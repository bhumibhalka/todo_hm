import { ENV } from "../lib/ENV.js";
import { generateToken } from "../lib/token.js";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import ErrorHandler from "../middlewares/error.middleware.js";
import User from "../models/user.model.js";

import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = asyncHandler(async (req, res, next) => {
  const { credential } = req.body;

  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  const { email, name, picture } = payload;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      username: name,
      email,
      password: Math.random().toString(36), // dummy password
      avatar: {
        url: picture,
      },
    });
  }

  const token = generateToken(user._id);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: ENV.NODE_ENV === "production",
  }).json({
    success: true,
    user,
  });
});

export const register = asyncHandler(async(req,res,next)=> {
    console.log("REGISTER HIT"); // add this
  const {username, email, password, role} = req.body;

  const existingUser = await User.findOne({email});
  if(existingUser){
    return next(new ErrorHandler('Email already exists',400))
  }

  const user = await User.create({
    username,
    email,
    password,
    role: role || 'user'
  })

  const token = generateToken(user._id);

  res.status(201).cookie('token', token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: ENV.NODE_ENV === "production",
  }).json({
    success: true,
    message: 'User registered successfully',
    user,
  })
})

export const login = asyncHandler(async(req,res,next)=> {
  const {email , password} = req.body;

  const user = await User.findOne({email}).select("+password")

  if(!user){
    return next(new ErrorHandler("User not found",404))
  }

  const isPasswordMatch = await user.comparePassword(password);
  if(!isPasswordMatch){
    return next(new ErrorHandler('Invaild Credentials',400))
  }

  const token = generateToken(user._id);
  
  res.status(200).cookie('token', token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: ENV.NODE_ENV === "production",
  }).json({
    success: true,
    message: 'User logged in successfully',
    user
  })

})

export const getUser = asyncHandler(async(req,res,next)=> {
const userId = req.user._id;

const user = await User.findById(userId);
if(!user){
  return next(new ErrorHandler('User not found', 404))
}

res.status(200).json({
  success: true,
  user
})

})

export const logout = asyncHandler(async(req,res,next) => {
  const userId = req.user._id;

  res.status(200).cookie('token', null, {
    httpOnly: true,
    sameSite: 'strict',
    secure: ENV.NODE_ENV === "production"
  }).json({
    success: true,
    message :'User loggout out successfully',
  })
})
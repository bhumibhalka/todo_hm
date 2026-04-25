import { ENV } from "../lib/ENV.js";
import User from "../models/user.model.js";
import { asyncHandler } from "./asyncHandler.middleware.js";
import ErrorHandler from "./error.middleware.js";
import jwt from 'jsonwebtoken';

export const isAuthenticated = asyncHandler(async(req,res,next) => {

  const token = req.cookies.token;
  if(!token) {
    return next(new ErrorHandler('Unauthorized: Please login to use this website',401))
  };

  const decoded = await jwt.verify(token, ENV.TOKEN_SECRET)
  if(!decoded) {
    return next (new ErrorHandler('Unauthorized: Invaild or expired token',401))
  }

  const user = await User.findById(decoded._id).select("-password");
  
  req.user = user;

  next()

})

export const isAuthorized = (...roles) => (req,res,next)=> {

    if(!roles.includes(req.user.role)){
     return next(new ErrorHandler(`User with role ${req.user.role} cannot access this resource`, 403));
    }
    next()
}

//401 - Unauthorized, 403 - forbbiden
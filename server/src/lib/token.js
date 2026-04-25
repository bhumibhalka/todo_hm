import jwt from 'jsonwebtoken';
import { ENV } from './ENV.js';

// export const generateToken = async(userId)=> {
//  return await jwt.sign({_id: userId}, ENV.TOKEN_SECRET, {
//   expiresIn: '15d'
//  })

//  //bad cause lib depends on express
// //  return res.cookie(token, 'token', {
// //   maxAge: 15 * 60 * 60 * 24 * 15,
// //   httpOnly: true,
// //   sameSite: 'strict',
// //   secure: ENV.NODE_ENV === "production"
// //  })
// }

export const generateToken = (userId) => {
 return jwt.sign({_id: userId}, ENV.TOKEN_SECRET, {
  expiresIn: '15d'
 })
}
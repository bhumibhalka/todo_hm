import "dotenv/config"

export const ENV = {
  PORT: process.env.PORT || 5001,
  NODE_ENV: process.env.NODE_ENV ,
  FRONTEND_URL: process.env.FRONTEND_URL ,
  MONGO_URI: process.env.MONGO_URI ,
  TOKEN_SECRET: process.env.TOKEN_SECRET ,
}
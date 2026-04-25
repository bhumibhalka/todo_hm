class ErrorHandler extends Error {
  constructor(message, statusCode){
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

// export const errorMiddleware = (err,req,res,next) => {
//   console.log(err)
//   const message =  err.message || "Something went wrong";

//   const statusCode = err.statusCode || 500;

//   res.status(statusCode).json({
//     success: false,
//     message,
//     stack: err.stack,
//   })

// }

export const errorMiddleware = (err, req, res, next) => {
  // This prints the REAL error to your terminal window
  console.error("ACTUAL ERROR:", err.name, err.message);
  console.error(err.stack); 

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message, // This will change "System error" to the real reason
    stack: err.stack      // This will show exactly which file/line failed
  });
};

export default ErrorHandler;
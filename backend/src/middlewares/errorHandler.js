const ApiError = require("../utils/ApiError");

const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";

  // Wrong MongoDB ObjectId error
  if (err.name === "CastError") {
    const message = `Resource not found. Invalid: ${err.path}`;
    err = new ApiError(400, message);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `${field} already exists. Please use another ${field}.`;
    err = new ApiError(400, message);
  }

  // JWT expired error
  if (err.name === "TokenExpiredError") {
    const message = "Your token has expired";
    err = new ApiError(401, message);
  }

  // JWT invalid error
  if (err.name === "JsonWebTokenError") {
    const message = "Invalid token";
    err = new ApiError(401, message);
  }

  // Validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
    err = new ApiError(400, messages);
  }

  return res.status(err.statusCode).json({
    success: false,
    message: err.message,
    error: err.error || {},
  });
};

module.exports = globalErrorHandler;

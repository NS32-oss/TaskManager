const { verifyToken } = require("../utils/jwt");
const ApiError = require("../utils/ApiError");

const verifyTokenMiddleware = (req, res, next) => {
  try {
    const token =
      req.headers.authorization?.split(" ")[1] ||
      req.headers.authorization;

    if (!token) {
      throw new ApiError(401, "No token provided");
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
        error: error.error,
      });
    }

    return res.status(401).json({
      success: false,
      message: error.message || "Invalid token",
    });
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this resource",
      });
    }

    next();
  };
};

module.exports = { verifyTokenMiddleware, authorizeRoles };

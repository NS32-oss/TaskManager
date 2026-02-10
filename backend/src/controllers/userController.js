const { validationResult } = require("express-validator");
const User = require("../models/User");
const apiResponse = require("../utils/apiResponse");

// @route   GET /api/v1/users
// @desc    Get all users (admin only)
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    return res.status(200).json(
      apiResponse(200, "Users retrieved successfully", users)
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/v1/users/:id
// @desc    Get user by ID
// @access  Private/Admin
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json(apiResponse(404, "User not found"));
    }

    return res.status(200).json(
      apiResponse(200, "User retrieved successfully", user)
    );
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/v1/users/:id
// @desc    Delete user (admin only)
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json(apiResponse(404, "User not found"));
    }

    return res.status(200).json(apiResponse(200, "User deleted successfully"));
  } catch (error) {
    next(error);
  }
};

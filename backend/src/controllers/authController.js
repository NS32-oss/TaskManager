const { validationResult } = require("express-validator");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");
const ApiError = require("../utils/ApiError");
const apiResponse = require("../utils/apiResponse");

// @route   POST /api/v1/auth/register
// @desc    Register a new user
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(
        apiResponse(400, "Validation failed", null, errors.array())
      );
    }

    const { name, email, password, role } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json(
        apiResponse(400, "User with this email already exists")
      );
    }

    // Create new user
    user = new User({
      name,
      email,
      password,
      role: role || "USER",
    });

    await user.save();

    // Generate JWT token
    const token = generateToken({
      userId: user._id,
      role: user.role,
    });

    const userResponse = user.toJSON();

    return res.status(201).json(
      apiResponse(201, "User registered successfully", {
        user: userResponse,
        token,
      })
    );
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/v1/auth/login
// @desc    Login user
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(
        apiResponse(400, "Validation failed", null, errors.array())
      );
    }

    const { email, password } = req.body;

    // Check for user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json(
        apiResponse(401, "Invalid email or password")
      );
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json(
        apiResponse(401, "Invalid email or password")
      );
    }

    // Generate JWT token
    const token = generateToken({
      userId: user._id,
      role: user.role,
    });

    const userResponse = user.toJSON();

    return res.status(200).json(
      apiResponse(200, "Login successful", {
        user: userResponse,
        token,
      })
    );
  } catch (error) {
    next(error);
  }
};

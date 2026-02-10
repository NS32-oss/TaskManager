const { validationResult } = require("express-validator");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const apiResponse = require("../utils/apiResponse");

// @route   POST /api/v1/tasks
// @desc    Create a new task
// @access  Private
exports.createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(
        apiResponse(400, "Validation failed", null, errors.array())
      );
    }

    const { title, description, status } = req.body;

    const task = new Task({
      title,
      description,
      status: status || "PENDING",
      user: req.user.userId,
    });

    await task.save();
    await task.populate("user", "name email role");

    return res.status(201).json(
      apiResponse(201, "Task created successfully", task)
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/v1/tasks
// @desc    Get all tasks (user gets own, admin gets all)
// @access  Private
exports.getAllTasks = async (req, res, next) => {
  try {
    let query = {};

    // If user is not admin, only get their tasks
    if (req.user.role !== "ADMIN") {
      query.user = req.user.userId;
    }

    const tasks = await Task.find(query)
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    return res.status(200).json(
      apiResponse(200, "Tasks retrieved successfully", tasks)
    );
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/v1/tasks/:id
// @desc    Get single task
// @access  Private
exports.getTaskById = async (req, res, next) => {
  try {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json(apiResponse(400, "Invalid task ID"));
    }

    const task = await Task.findById(req.params.id).populate(
      "user",
      "name email role"
    );

    if (!task) {
      return res.status(404).json(apiResponse(404, "Task not found"));
    }

    // Check authorization
    if (
      req.user.role !== "ADMIN" &&
      task.user._id.toString() !== req.user.userId
    ) {
      return res.status(403).json(
        apiResponse(403, "Not authorized to access this task")
      );
    }

    return res.status(200).json(
      apiResponse(200, "Task retrieved successfully", task)
    );
  } catch (error) {
    next(error);
  }
};

// @route   PUT /api/v1/tasks/:id
// @desc    Update task
// @access  Private
exports.updateTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(
        apiResponse(400, "Validation failed", null, errors.array())
      );
    }

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json(apiResponse(400, "Invalid task ID"));
    }

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json(apiResponse(404, "Task not found"));
    }

    // Check authorization
    if (
      req.user.role !== "ADMIN" &&
      task.user.toString() !== req.user.userId
    ) {
      return res.status(403).json(
        apiResponse(403, "Not authorized to update this task")
      );
    }

    // Update fields
    if (req.body.title) task.title = req.body.title;
    if (req.body.description) task.description = req.body.description;
    if (req.body.status) task.status = req.body.status;

    await task.save();
    await task.populate("user", "name email role");

    return res.status(200).json(
      apiResponse(200, "Task updated successfully", task)
    );
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/v1/tasks/:id
// @desc    Delete task
// @access  Private
exports.deleteTask = async (req, res, next) => {
  try {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json(apiResponse(400, "Invalid task ID"));
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json(apiResponse(404, "Task not found"));
    }

    // Check authorization
    if (
      req.user.role !== "ADMIN" &&
      task.user.toString() !== req.user.userId
    ) {
      return res.status(403).json(
        apiResponse(403, "Not authorized to delete this task")
      );
    }

    await Task.findByIdAndDelete(req.params.id);

    return res.status(200).json(apiResponse(200, "Task deleted successfully"));
  } catch (error) {
    next(error);
  }
};

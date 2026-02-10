const express = require("express");
const { body } = require("express-validator");
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { verifyTokenMiddleware } = require("../middlewares/auth");

const router = express.Router();

// All task routes require authentication
router.use(verifyTokenMiddleware);

// Create task validation
router.post(
  "/",
  [
    body("title")
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .isLength({ min: 3 })
      .withMessage("Title must be at least 3 characters")
      .isLength({ max: 100 })
      .withMessage("Title cannot exceed 100 characters"),
    body("description")
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description cannot exceed 1000 characters"),
    body("status")
      .optional()
      .isIn(["PENDING", "IN_PROGRESS", "COMPLETED"])
      .withMessage("Status must be PENDING, IN_PROGRESS, or COMPLETED"),
  ],
  createTask
);

// Get all tasks
router.get("/", getAllTasks);

// Get task by ID
router.get("/:id", getTaskById);

// Update task validation
router.put(
  "/:id",
  [
    body("title")
      .optional()
      .trim()
      .isLength({ min: 3 })
      .withMessage("Title must be at least 3 characters")
      .isLength({ max: 100 })
      .withMessage("Title cannot exceed 100 characters"),
    body("description")
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description cannot exceed 1000 characters"),
    body("status")
      .optional()
      .isIn(["PENDING", "IN_PROGRESS", "COMPLETED"])
      .withMessage("Status must be PENDING, IN_PROGRESS, or COMPLETED"),
  ],
  updateTask
);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;

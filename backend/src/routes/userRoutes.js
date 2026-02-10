const express = require("express");
const {
  getAllUsers,
  getUserById,
  deleteUser,
} = require("../controllers/userController");
const {
  verifyTokenMiddleware,
  authorizeRoles,
} = require("../middlewares/auth");

const router = express.Router();

// All user routes require authentication and admin role
router.use(verifyTokenMiddleware);
router.use(authorizeRoles("ADMIN"));

// Get all users
router.get("/", getAllUsers);

// Get user by ID
router.get("/:id", getUserById);

// Delete user
router.delete("/:id", deleteUser);

module.exports = router;

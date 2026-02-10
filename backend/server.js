require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const connectDB = require("./src/config/database");

// Import routes
const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");
const taskRoutes = require("./src/routes/taskRoutes");

// Import middlewares
const globalErrorHandler = require("./src/middlewares/errorHandler");

// Initialize express app
const app = express();

// Connect to database
connectDB();

// ==================== MIDDLEWARES ====================

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

// Body parser
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ limit: "10kb", extended: true }));

// Logging
app.use(morgan("combined"));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per 15 minutes
  message: "Too many requests, please try again later.",
});

app.use("/api/", limiter);

// ==================== ROUTES ====================

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "✓ Server is running" });
});

// API v1 routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/tasks", taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handling middleware
app.use(globalErrorHandler);

// ==================== SERVER ====================

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║   Task Management API Running         ║
  ║   Port: ${PORT}                            ║
  ║   Environment: ${process.env.NODE_ENV}    ║
  ╚═══════════════════════════════════════╝
  `);
});

// Unhandled Promise Rejection Handler
process.on("unhandledRejection", (err) => {
  console.error(`✗ Unhandled Rejection: ${err.message}`);
  server.close(() => {
    process.exit(1);
  });
});

module.exports = app;

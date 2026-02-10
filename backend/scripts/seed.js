// Database Seeding Script
// Run: node scripts/seed.js

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../src/models/User");
const Task = require("../src/models/Task");
const { hashPassword } = require("../src/utils/password");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✓ Connected to MongoDB");
  } catch (error) {
    console.error("✗ Database connection error:", error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log("Cleared existing data");

    // Hash passwords
    const hashedPassword = await hashPassword("password123");

    // Create users
    const users = await User.insertMany([
      {
        name: "Test User",
        email: "user@example.com",
        password: hashedPassword,
        role: "USER",
      },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedPassword,
        role: "ADMIN",
      },
      {
        name: "John Doe",
        email: "john@example.com",
        password: hashedPassword,
        role: "USER",
      },
    ]);
    console.log("✓ Created 3 users");

    // Create tasks for first user
    await Task.insertMany([
      {
        title: "Complete REST API",
        description: "Build a complete REST API with authentication",
        status: "IN_PROGRESS",
        user: users[0]._id,
      },
      {
        title: "Build Frontend",
        description: "Create React frontend with task management",
        status: "PENDING",
        user: users[0]._id,
      },
      {
        title: "Write Tests",
        description: "Write unit and integration tests",
        status: "PENDING",
        user: users[0]._id,
      },
      {
        title: "Deploy Application",
        description: "Deploy to production servers",
        status: "COMPLETED",
        user: users[0]._id,
      },
    ]);
    console.log("✓ Created 4 tasks");

    // Create tasks for second user
    await Task.insertMany([
      {
        title: "Code Review",
        description: "Review pull requests",
        status: "IN_PROGRESS",
        user: users[2]._id,
      },
      {
        title: "Update Documentation",
        description: "Update API documentation",
        status: "PENDING",
        user: users[2]._id,
      },
    ]);
    console.log("✓ Created 2 more tasks");

    console.log("\n✓ Database seeded successfully!");
    console.log("\nSample Credentials:");
    console.log("User Email: user@example.com");
    console.log("User Password: password123");
    console.log("Admin Email: admin@example.com");
    console.log("Admin Password: password123");

    process.exit(0);
  } catch (error) {
    console.error("✗ Seeding error:", error);
    process.exit(1);
  }
};

connectDB().then(() => seedDatabase());

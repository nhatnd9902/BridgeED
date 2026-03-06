const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    console.log("⚠️  Server will continue running without database connection");
    console.log(
      "🔧 To fix: Start MongoDB or check your MONGO_URI in .env file",
    );
    // Don't exit the process - let the server run without DB
  }
};

// Connect to database
connectDB();

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to BridgeED Backend API",
    version: process.env.API_VERSION || "v1",
    status: "Server is running successfully! 🚀",
    database:
      mongoose.connection.readyState === 1 ? "Connected ✅" : "Disconnected ❌",
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: {
      status:
        mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      readyState: mongoose.connection.readyState,
    },
  });
});

// API routes (will be added later)
app.use("/api/v1", (req, res) => {
  res.json({
    message: "API v1 endpoint",
    availableRoutes: ["GET /", "GET /health", "GET /api/v1"],
  });
});

// 404 handler - must be last route
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Error:", error.message);
  res.status(500).json({
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? error.message : undefined,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
🚀 Server is running on port ${PORT}
📝 Environment: ${process.env.NODE_ENV || "development"}
🔗 URL: http://localhost:${PORT}
📊 Health check: http://localhost:${PORT}/health
  `);
});

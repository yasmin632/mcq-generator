// server.js
// Entry point for the backend server.
// Sets up Express, middleware, and mounts the MCQ API routes.

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const mcqRoutes = require("./routes/mcqRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors());
app.use(express.json({ limit: "2mb" }));

// --- Serve the frontend files stored in this repository's root directory ---
app.use(express.static(__dirname));

// --- API routes ---
app.use("/api", mcqRoutes);

// --- Health check endpoint (useful for quick testing) ---
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "MCQ Generator backend is running." });
});

// --- Fallback error handler for anything unexpected ---
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ success: false, error: "Unexpected server error." });
});

app.listen(PORT, () => {
  console.log(`MCQ Generator server running at http://localhost:${PORT}`);
});

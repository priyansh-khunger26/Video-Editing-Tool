// server/src/app.js
const express = require("express");
const cors = require("cors");
const videoRoutes = require("./routes/videoRoutes");

const app = express();

// Basic middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Video backend running" });
});

// Video-related routes
app.use("/api/videos", videoRoutes);

module.exports = app;

import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

const PORT = process.env.PORT || 5000;


// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


// Middleware
app.use(express.json());
app.use(cookieParser());


// Health check
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "🚀 Auth API is running",
  });
});


// Routes
app.use("/api/auth", authRoutes);


// Error handler
app.use(errorHandler);


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
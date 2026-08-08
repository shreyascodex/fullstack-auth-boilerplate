import { Router } from "express";

import {
  register,
  login,
  profile,
  forgotPassword,
} from "../controllers/auth.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public routes
router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);

// Protected route
router.get("/profile", protect, profile);

export default router;
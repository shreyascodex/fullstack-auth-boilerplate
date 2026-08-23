import { Router } from "express";

import {
  register,
  login,
  logout,
  me,
  verifyEmail,
} from "../controllers/auth.controller";

import {
  forgotPassword,
  verifyCode,
  resetPassword,
} from "../controllers/password.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, me);
router.post("/verify-email", verifyEmail);

router.post("/forgot-password", forgotPassword);
router.post("/verify-code", verifyCode);
router.post("/reset-password", resetPassword);

export default router;
import { Router } from "express";

import {
  register,
  login,
  profile,
} from "../controllers/auth.controller";

import {
  forgotPassword,
  verifyCode,
  resetPassword,
} from "../controllers/password.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// =========================
// AUTH
// =========================

router.post("/register", register);

router.post("/login", login);

router.get(
  "/profile",
  protect,
  profile
);

// =========================
// PASSWORD RECOVERY
// =========================

router.post(
  "/forgot-password",
  forgotPassword
);

router.post(
  "/verify-code",
  verifyCode
);

router.post(
  "/reset-password",
  resetPassword
);

export default router;
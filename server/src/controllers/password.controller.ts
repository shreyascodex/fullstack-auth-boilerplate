import { Request, Response } from "express";
import bcrypt from "bcrypt";

import {
  findUserByEmail,
  updateUser,
} from "../data/user.service";

// =========================
// FORGOT PASSWORD
// =========================

export const forgotPassword = async (
  req: Request,
  res: Response
) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const user =
      findUserByEmail(normalizedEmail);

    // Don't reveal whether email exists
    if (!user) {
      return res.json({
        success: true,
        message:
          "If an account exists with this email, a verification code has been sent.",
      });
    }

    // Locked for 1 minute
    if (
      user.verificationLockedUntil &&
      Date.now() <
        user.verificationLockedUntil
    ) {
      const remainingSeconds =
        Math.ceil(
          (user.verificationLockedUntil -
            Date.now()) /
            1000
        );

      return res.status(429).json({
        success: false,
        message: `Too many attempts. Try again in ${remainingSeconds} seconds.`,
      });
    }

    const verificationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    user.verificationCode =
      verificationCode;

    user.verificationCodeExpires =
      Date.now() + 10 * 60 * 1000;

    user.verificationAttempts = 0;

    user.verificationLockedUntil =
      undefined;

    user.canResetPassword = false;

    updateUser(user);

    console.log(
      `Verification code for ${user.email}: ${verificationCode}`
    );

    return res.json({
      success: true,
      message:
        "Verification code sent successfully",
    });
  } catch (error) {
    console.error(
      "Forgot Password Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =========================
// VERIFY CODE
// =========================

export const verifyCode = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message:
          "Email and verification code are required",
      });
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const user =
      findUserByEmail(normalizedEmail);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (
      user.verificationLockedUntil &&
      Date.now() <
        user.verificationLockedUntil
    ) {
      const remainingSeconds =
        Math.ceil(
          (user.verificationLockedUntil -
            Date.now()) /
            1000
        );

      return res.status(429).json({
        success: false,
        message: `Too many attempts. Try again in ${remainingSeconds} seconds.`,
      });
    }

    if (
      !user.verificationCode ||
      !user.verificationCodeExpires ||
      Date.now() >
        user.verificationCodeExpires
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Verification code has expired.",
      });
    }

    if (
      user.verificationCode !== code
    ) {
      user.verificationAttempts++;

      if (
        user.verificationAttempts >= 3
      ) {
        user.verificationLockedUntil =
          Date.now() + 60 * 1000;

        user.verificationAttempts = 0;

        updateUser(user);

        return res.status(429).json({
          success: false,
          message:
            "Too many attempts. Try again in 60 seconds.",
        });
      }

      updateUser(user);

      return res.status(400).json({
        success: false,
        message: `Invalid verification code. ${
          3 -
          user.verificationAttempts
        } attempt(s) remaining.`,
      });
    }

    user.verificationAttempts = 0;
    user.verificationLockedUntil =
      undefined;
    user.verificationCode =
      undefined;
    user.verificationCodeExpires =
      undefined;
    user.canResetPassword = true;

    updateUser(user);

    return res.json({
      success: true,
      message:
        "Verification successful.",
    });
  } catch (error) {
    console.error(
      "Verify Code Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =========================
// RESET PASSWORD
// =========================

export const resetPassword = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } =
      req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Email and password are required",
      });
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const user =
      findUserByEmail(normalizedEmail);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.canResetPassword) {
      return res.status(403).json({
        success: false,
        message:
          "Verify your code before resetting your password.",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    user.password = hashedPassword;

    user.canResetPassword = false;
    user.verificationCode =
      undefined;
    user.verificationCodeExpires =
      undefined;
    user.verificationAttempts = 0;
    user.verificationLockedUntil =
      undefined;

    updateUser(user);

    return res.json({
      success: true,
      message:
        "Password reset successfully.",
    });
  } catch (error) {
    console.error(
      "Reset Password Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
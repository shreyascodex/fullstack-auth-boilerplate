import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { randomUUID } from "crypto";

import { users } from "../data/users";
import { generateToken } from "../utils/jwt";

// =========================
// REGISTER
// =========================

export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const existingUser = users.find(
      (user) => user.email === normalizedEmail
    );

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const newUser = {
      id: randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      verificationAttempts: 0,
    };

    users.push(newUser);

    const token = generateToken(
      newUser.id,
      newUser.email
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =========================
// LOGIN
// =========================

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } = req.body;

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

    const user = users.find(
      (user) => user.email === normalizedEmail
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(
      user.id,
      user.email
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =========================
// PROFILE
// =========================

export const profile = (
  req: Request,
  res: Response
) => {
  try {
    const authUser = (req as any).user;

    const user = users.find(
      (user) => user.id === authUser.userId
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =========================
// FORGOT PASSWORD
// SEND VERIFICATION CODE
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

    const user = users.find(
      (user) => user.email === normalizedEmail
    );

    // Don't reveal whether email exists
    if (!user) {
      return res.json({
        success: true,
        message:
          "If an account exists with this email, a verification code has been sent.",
      });
    }

    // Check 1-minute lock
    if (
      user.verificationLockedUntil &&
      Date.now() < user.verificationLockedUntil
    ) {
      const remainingSeconds = Math.ceil(
        (user.verificationLockedUntil -
          Date.now()) /
          1000
      );

      return res.status(429).json({
        success: false,
        message: `Too many attempts. Try again in ${remainingSeconds} seconds.`,
      });
    }

    // Generate 6-digit code
    const verificationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // Code valid for 10 minutes
    const verificationCodeExpires =
      Date.now() + 10 * 60 * 1000;

    user.verificationCode =
      verificationCode;

    user.verificationCodeExpires =
      verificationCodeExpires;

    user.verificationAttempts = 0;

    user.verificationLockedUntil =
      undefined;

    // Development only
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
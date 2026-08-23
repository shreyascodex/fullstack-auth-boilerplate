import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";

import { prisma } from "../config/prisma";
import { generateCode, toSafeUser } from "../services/auth.service";
import { sendAuthCode } from "../services/mail.service";
import { generateToken } from "../utils/jwt";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    if (typeof password !== "string" || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      const error = new Error("This email is already registered.");
      (error as any).statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationCode = generateCode();

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        verificationCode,
        verificationCodeExpires: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    await sendAuthCode(user.email, verificationCode, "verification");

    const token = generateToken(user.id, user.email);

    const response: Record<string, unknown> = {
      success: true,
      message: "Registration successful. Please verify your email.",
      token,
      user: toSafeUser(user),
    };

    if (process.env.NODE_ENV !== "production") {
      response.verificationCode = verificationCode;
    }

    return res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      const error = new Error("Invalid email or password.");
      (error as any).statusCode = 401;
      throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      const error = new Error("Invalid email or password.");
      (error as any).statusCode = 401;
      throw error;
    }

    if (!user.emailVerified) {
      const error = new Error("Please verify your email before logging in.");
      (error as any).statusCode = 403;
      throw error;
    }

    const token = generateToken(user.id, user.email);

    return res.json({
      success: true,
      message: "Login successful.",
      token,
      user: toSafeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (_req: Request, res: Response) => {
  res.clearCookie("token");

  return res.json({
    success: true,
    message: "Logged out successfully.",
  });
};

export const me = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.userId;

    if (!userId) {
      const error = new Error("User is not authenticated.");
      (error as any).statusCode = 401;
      throw error;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      const error = new Error("User not found.");
      (error as any).statusCode = 404;
      throw error;
    }

    return res.json({
      success: true,
      user: toSafeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message: "Email and verification code are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      const error = new Error("User not found.");
      (error as any).statusCode = 404;
      throw error;
    }

    if (!user.verificationCode || !user.verificationCodeExpires) {
      const error = new Error("No verification code was found for this account.");
      (error as any).statusCode = 400;
      throw error;
    }

    if (new Date() > user.verificationCodeExpires) {
      const error = new Error("The verification code has expired.");
      (error as any).statusCode = 400;
      throw error;
    }

    if (user.verificationCode !== code) {
      const error = new Error("Invalid verification code.");
      (error as any).statusCode = 400;
      throw error;
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        verificationCode: null,
        verificationCodeExpires: null,
      },
    });

    return res.json({
      success: true,
      message: "Email verified successfully.",
      user: toSafeUser(updatedUser),
    });
  } catch (error) {
    next(error);
  }
};
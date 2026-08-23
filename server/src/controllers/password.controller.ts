import { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";

import { prisma } from "../config/prisma";
import { generateCode } from "../services/auth.service";
import { sendAuthCode } from "../services/mail.service";

export const forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return res.json({
        success: true,
        message: "If an account exists for this email, a reset code has been sent.",
      });
    }

    const verificationCode = generateCode();

    await prisma.user.update({
      where: { id: user.id },
      data: {
        verificationCode,
        verificationCodeExpires: new Date(Date.now() + 10 * 60 * 1000),
        canResetPassword: false,
      },
    });

    await sendAuthCode(user.email, verificationCode, "password reset");

    const response: Record<string, unknown> = {
      success: true,
      message: "A reset code has been sent to your email.",
    };

    if (process.env.NODE_ENV !== "production") {
      response.verificationCode = verificationCode;
    }

    return res.json(response);
  } catch (error) {
    next(error);
  }
};

export const verifyCode = async (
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
      const error = new Error("No verification code is active for this account.");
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

    await prisma.user.update({
      where: { id: user.id },
      data: {
        canResetPassword: true,
      },
    });

    return res.json({
      success: true,
      message: "Code verified. You can now reset your password.",
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (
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

    if (typeof password !== "string" || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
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

    if (!user.canResetPassword) {
      const error = new Error("Please verify the reset code before changing your password.");
      (error as any).statusCode = 403;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        verificationCode: null,
        verificationCodeExpires: null,
        canResetPassword: false,
      },
    });

    return res.json({
      success: true,
      message: "Password reset successfully.",
    });
  } catch (error) {
    next(error);
  }
};
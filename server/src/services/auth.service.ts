import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

import { generateToken } from "../utils/jwt";

const prisma = new PrismaClient();

export type SafeUser = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export const toSafeUser = (user: {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}): SafeUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  emailVerified: user.emailVerified,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export const generateCode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

export const createUser = async (name: string, email: string, password: string) => {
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
      emailVerified: false,
    },
  });

  return {
    user,
    token: generateToken(user.id, user.email),
    verificationCode,
  };
};

export const authenticateUser = async (email: string, password: string) => {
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

  return {
    user,
    token: generateToken(user.id, user.email),
  };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    const error = new Error("User not found.");
    (error as any).statusCode = 404;
    throw error;
  }

  return user;
};

export const verifyEmailForUser = async (email: string, code: string) => {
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
    const error = new Error("No verification code was found.");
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

  return updatedUser;
};

import jwt, { Secret, SignOptions } from "jsonwebtoken";

interface JwtPayload {
  userId: string;
  email: string;
  iat?: number;
  exp?: number;
}

const JWT_SECRET: Secret = (() => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined in the environment variables.");
  }

  return secret as Secret;
})();

export const generateToken = (
  userId: string,
  email: string
): string => {
  const payload = { userId, email };
  const options: SignOptions = { expiresIn: "7d" };

  return jwt.sign(payload, JWT_SECRET, options);
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
};
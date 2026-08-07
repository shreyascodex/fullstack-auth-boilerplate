import jwt, { Secret, SignOptions } from "jsonwebtoken";

interface JwtPayload {
  userId: string;
  email: string;
}

const JWT_SECRET: Secret = process.env.JWT_SECRET as string;

export const generateToken = (
  userId: string,
  email: string
): string => {
  const payload = { userId, email };

  const options: SignOptions = {
    expiresIn: "7d",
  };

  return jwt.sign(payload, JWT_SECRET, options);
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
};
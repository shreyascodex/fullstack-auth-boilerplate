import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";

export const protect = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    const cookieToken = req.cookies?.token;
    const rawToken = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader || cookieToken;

    if (!rawToken) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    const decoded = verifyToken(rawToken);
    (req as any).user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};
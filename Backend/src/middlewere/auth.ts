import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization;
  const token = header?.split(" ")[1];

  if (!header?.startsWith("Bearer ") || !token) {
    res.status(401).json({ message: "Token missing or invalid" });
    return;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);

    if (typeof decoded === "string" || typeof decoded.userId !== "number") {
      res.status(401).json({ message: "Invalid token" });
      return;
    }

    res.locals.userId = decoded.userId;

    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
}

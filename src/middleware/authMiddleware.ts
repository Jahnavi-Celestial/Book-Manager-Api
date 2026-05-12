import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../config/config.ts";

export async function verifyUser(req: Request, res: Response, next: NextFunction) {
  try {
    const token: string | undefined = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, config.JWT_SECRET);
    console.log(decoded)

    req.user = decoded;

    next();
  } catch (error) {
    res.json({ message: "Invalid Token" });
  }
}

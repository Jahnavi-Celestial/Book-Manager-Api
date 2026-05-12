import pool from "../config/database.ts";
import config from "../config/config.ts";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import type {Request, Response} from "express";

interface Register{
  username: string,
  email: string,
  password: string
}

interface Login{
  email: string,
  password: string
}

export async function register(req: Request, res: Response) {
  const { username, email, password }: Register = req.body;

  try {
    const hashedPassword = crypto
      .createHash("sha256")
      .update(password)
      .digest("hex");

    const user = await pool.query(
      "INSERT INTO users (username, email, password) VALUES($1,$2,$3)",
      [username, email, password],
    );

    res.json({
      message: "User registered successfully",
    });
  } catch (error: any) {
    res.json({
      message: error.message,
    });
  }
}

export async function login(req: Request, res: Response) {
  const { email, password }: Login = req.body;
  try {
    const result = await pool.query("SELECT * from users WHERE email = $1", [
      email,
    ]);

    const user = result.rows[0];

    if (!user) {
      return res.json({
        message: "User not found",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      config.JWT_SECRET,
    );

    res.json({
        message: "Logged In",
        token
    })
  } catch (error: any) {
    res.json({
      message: error.message,
    });
  }
}

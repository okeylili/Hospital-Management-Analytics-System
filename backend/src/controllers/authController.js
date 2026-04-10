import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin.js";
import { AppError } from "../utils/AppError.js";

const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1d" });

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return next(new AppError("Username and password are required", 400));
    }

    const admin = await Admin.findOne({ username }).select("+password");
    if (!admin || !(await admin.comparePassword(password))) {
      return next(new AppError("Invalid credentials", 401));
    }

    const token = signToken({ id: admin._id, username: admin.username, role: "admin" });
    res.json({ success: true, token });
  } catch (error) {
    next(error);
  }
};

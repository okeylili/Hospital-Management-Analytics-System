import cors from "cors";
import express from "express";
import morgan from "morgan";
import { analyticsRouter } from "./routes/analyticsRoutes.js";
import { authRouter } from "./routes/authRoutes.js";
import { resourceRouter } from "./routes/resourceRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Hospital Analytics API is running" });
});

app.use("/api/auth", authRouter);
app.use("/api", resourceRouter);
app.use("/api/analytics", analyticsRouter);

app.use(errorHandler);

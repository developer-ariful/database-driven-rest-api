import express, { type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";

const app = express();

// Middleware
app.use([
  // Security
  helmet(),
  // CORS
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
  // Body parsing
  express.json(),
  express.urlencoded({ extended: true }),
]);

// Health Route
app.get("/api/v1/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "API is running",
    data: {
      service: "Database-Driven REST API",
      status: "healthy",
    },
  });
});

export default app;

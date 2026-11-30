import type { RequestHandler } from "express";
import { env } from "../config/env.js";

export const requestLoggerMiddleware: RequestHandler = (req, res, next) => {
  const startTime = Date.now();

   res.on("finish", () => {
    const duration = Date.now() - startTime;
    const timestamp = new Date().toISOString();

    const logEntry = {
      timestamp,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: duration,
    };

    if (env.NODE_ENV === "development") {
      console.log(
        `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
      );
    } else {
      console.log(JSON.stringify(logEntry));
    }
  });

  next();
};

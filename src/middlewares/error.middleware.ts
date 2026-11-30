import type { ErrorRequestHandler } from "express";
import { ApiError } from "../shared/errors/api-error.js";
import { env } from "../config/env.js";
import { sendError } from "../shared/responses/api-response.js";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  let statusCode = 500;
  let message = "Internal server error";

  if (error instanceof ApiError && error.isOperational) {
    statusCode = error.statusCode;
    message = error.message;
  }
  // Log unexpected errors
  if (!(error instanceof ApiError) || !error.isOperational) {
    console.error("Unexpected application error:", error);
  }
  // Development - only diagnostic information
  if (env.NODE_ENV === "development") {
    console.error("Error details:", error);
  }

  return sendError(res, message, statusCode);
};

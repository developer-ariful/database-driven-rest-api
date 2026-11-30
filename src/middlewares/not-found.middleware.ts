import type { RequestHandler } from "express";
import { ApiError } from "../shared/errors/api-error.js";

export const notFoundMiddleware: RequestHandler = (req, _res, next) => {
  next(
    new ApiError(`API endpoint not found: ${req.method} ${req.originalUrl}`, 404),
  );
};

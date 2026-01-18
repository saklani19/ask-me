import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors.js";

export function errorHandler(
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isAppError = err instanceof AppError;

  const statusCode = isAppError ? err.statusCode : 500;
  const message = err.message || "Internal server error";

  const errorResponse: {
    error: {
      message: string;
      stack?: string | undefined;
      details?: unknown;
    };
  } = {
    error: {
      message,
    },
  };

  if (process.env.NODE_ENV !== "production") {
    errorResponse.error.stack = err.stack;
  }

  if (isAppError && err.details) {
    errorResponse.error.details = err.details;
  }

  res.status(statusCode).json(errorResponse);
}

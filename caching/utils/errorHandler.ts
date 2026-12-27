import { NextFunction, Request, Response } from "express";
import { AppError } from "./AppError.js";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  // If headers already sent, let Express handle it
  if (res.headersSent) return next(err);

  const isAppError = err instanceof AppError;

  const statusCode = isAppError ? err.statusCode : 500;
  const errorCode = isAppError ? err.errorCode : "INTERNAL_ERROR";
  const message = isAppError ? err.message : "Something went wrong";

  // Optional: log unexpected errors
  if (!isAppError) {
    console.error("[UNHANDLED ERROR]", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorCode,
  });
}

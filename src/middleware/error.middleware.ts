import type { ErrorRequestHandler } from "express";

import { AppError } from "../utils/app-error";
import { logger } from "../config/logger";

export const errorMiddleWare: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  const isOperationalError = error instanceof AppError;

  const statusCode = isOperationalError ? error.statusCode : 500;

  const message = isOperationalError ? error.message : "internal server error";

  if (!isOperationalError) {
    logger.error({ err: error }, "Unexpected application error");
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(isOperationalError && error.details ? { error: error.details } : {}),
  });
};

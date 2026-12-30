import { timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";

import { env } from "../config/env";
import { AppError } from "../utils/app-error";

export const serviceAuth: RequestHandler = (req, _res, next) => {
  // Check whether authentication is configured.
  if (!env.SERVICE_API_KEY) {
    next(new AppError("Service authentication is not configured", 503));
    return;
  }

  // Read the API key sent by the requesting service.
  const providedKey = req.header("x-service-api-key");

  if (!providedKey) {
    next(new AppError("Unauthorized", 401));
    return;
  }

  const expectedBuffer = Buffer.from(env.SERVICE_API_KEY);
  const providedBuffer = Buffer.from(providedKey);

  // timingSafeEqual requires both buffers to have equal lengths.
  if (
    expectedBuffer.length !== providedBuffer.length ||
    !timingSafeEqual(expectedBuffer, providedBuffer)
  ) {
    next(new AppError("Unauthorized", 401));
    return;
  }

  // API key is valid. Continue to the requested route.
  next();
};

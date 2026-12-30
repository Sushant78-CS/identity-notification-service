import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";
import { healthTestSchema } from "./health.schema";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Notification Service is healthy",
    timestamp: new Date().toISOString(),
  });
});

router.post("/test", validate(healthTestSchema), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Request validation successful",
    data: req.body,
  });
});

export default router;

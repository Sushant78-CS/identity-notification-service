import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";

import {
  sendPushNotificationSchema,
  sendBulkPushNotificationSchema,
} from "./push.schema";

import { sendPushNotification, sendBulkPushNotification } from "./push.service";

const router = Router();

// Send notification to one device.
router.post(
  "/send",
  validate(sendPushNotificationSchema),
  async (req, res, next) => {
    try {
      const result = await sendPushNotification(req.body);

      res.status(200).json({
        success: true,
        message: "Push notification sent successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Send notification to multiple users.
router.post(
  "/send-bulk",
  validate(sendBulkPushNotificationSchema),
  async (req, res, next) => {
    try {
      const result = await sendBulkPushNotification(req.body);

      res.status(200).json({
        success: true,
        message: "Bulk push notification processed",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
);

export default router;

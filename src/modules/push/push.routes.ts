import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";
import { sendPushNotificationSchema } from "./push.schema";
import { sendPushNotification } from "./push.service";

const router = Router();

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

export default router;

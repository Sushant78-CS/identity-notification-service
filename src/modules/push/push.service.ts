import { getMessaging } from "firebase-admin/messaging";

import { AppError } from "../../utils/app-error";
import { logger } from "../../config/logger";
import type { SendPushNotificationRequest } from "./push.schema";

export const sendPushNotification = async (
  request: SendPushNotificationRequest,
) => {
  try {
    const messageId = await getMessaging().send({
      token: request.token,

      notification: {
        title: request.title,
        body: request.body,
      },

      ...(request.data ? { data: request.data } : {}),

      android: {
        priority: "high",
        notification: {
          sound: "default",
        },
      },
    });

    logger.info({ messageId }, "Push notification sent successfully");

    return { messageId };
  } catch (error) {
    logger.error({ err: error }, "Failed to send push notification");

    throw new AppError("Unable to send push notification", 502);
  }
};

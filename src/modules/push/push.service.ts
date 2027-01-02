import { and, eq, inArray } from "drizzle-orm";
import { getMessaging } from "firebase-admin/messaging";

import { db } from "../../database/client";
import {
  deviceTokens,
  notifications,
  notificationDeliveries,
} from "../../database/schema";
import { AppError } from "../../utils/app-error";
import { logger } from "../../config/logger";

import type {
  SendPushNotificationRequest,
  SendBulkPushNotificationRequest,
} from "./push.schema";
import { PUSH_RETRY_CONFIG, RETRYABLE_FCM_ERRORS } from "./push.constants";

// Existing single-device notification service.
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

// Bulk notification service with per-device delivery tracking.
export const sendBulkPushNotification = async (
  request: SendBulkPushNotificationRequest,
) => {
  const userIds = [...new Set(request.userIds)];

  const [notification] = await db
    .insert(notifications)
    .values({
      createdBy: request.createdBy,
      type: request.type,
      title: request.title,
      body: request.body,
      data: request.data ?? null,
      status: "PROCESSING",
    })
    .returning({
      id: notifications.id,
    });

  if (!notification) {
    throw new AppError("Failed to create notification record", 500);
  }

  try {
    // Find active devices belonging to the selected users.
    const devices = await db
      .select({
        id: deviceTokens.id,
        userId: deviceTokens.userId,
        token: deviceTokens.token,
      })
      .from(deviceTokens)
      .where(
        and(
          inArray(deviceTokens.userId, userIds),
          eq(deviceTokens.isActive, true),
        ),
      );

    if (devices.length === 0) {
      await db
        .update(notifications)
        .set({
          status: "FAILED",
          updatedAt: new Date(),
        })
        .where(eq(notifications.id, notification.id));

      return {
        notificationId: notification.id,
        totalDevices: 0,
        successCount: 0,
        failureCount: 0,
        invalidTokensDeactivated: 0,
        message: "No active devices found for the selected users.",
      };
    }

    let successCount = 0;
    let failureCount = 0;

    const invalidTokens: string[] = [];

    const batchSize = 500;

    for (let i = 0; i < devices.length; i += batchSize) {
      const batch = devices.slice(i, i + batchSize);
      const tokens = batch.map((device) => device.token);

      const response = await getMessaging().sendEachForMulticast({
        tokens,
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

      successCount += response.successCount;
      failureCount += response.failureCount;

      // Create one delivery record for every device.
      // Inside the response.responses.map() callback:

      const deliveryRecords = response.responses.map((result, index) => {
        const device = batch[index]!;
        const now = new Date();

        const errorCode = result.success ? null : (result.error?.code ?? null);

        const isInvalidToken =
          errorCode === "messaging/invalid-registration-token" ||
          errorCode === "messaging/registration-token-not-registered";

        const isRetryable =
          !result.success &&
          RETRYABLE_FCM_ERRORS.includes(
            errorCode as (typeof RETRYABLE_FCM_ERRORS)[number],
          );

        if (isInvalidToken) {
          invalidTokens.push(device.token);
        }

        const nextRetryAt = isRetryable
          ? new Date(now.getTime() + PUSH_RETRY_CONFIG.RETRY_DELAYS[0])
          : null;

        return {
          notificationId: notification.id,
          userId: device.userId,
          deviceTokenId: device.id,
          status: result.success ? ("SENT" as const) : ("FAILED" as const),
          fcmMessageId: result.success ? (result.messageId ?? null) : null,
          errorCode,
          errorMessage: result.success ? null : (result.error?.message ?? null),
          retryCount: 0,
          nextRetryAt,
          lastAttemptAt: now,
          sentAt: result.success ? now : null,
        };
      });

      await db.insert(notificationDeliveries).values(deliveryRecords);
    }

    // Deactivate permanently invalid device tokens.
    if (invalidTokens.length > 0) {
      await db
        .update(deviceTokens)
        .set({
          isActive: false,
          updatedAt: new Date(),
        })
        .where(inArray(deviceTokens.token, invalidTokens));
    }

    const status = successCount > 0 ? "SENT" : "FAILED";

    await db
      .update(notifications)
      .set({
        status,
        sentAt: successCount > 0 ? new Date() : null,
        updatedAt: new Date(),
      })
      .where(eq(notifications.id, notification.id));

    logger.info(
      {
        notificationId: notification.id,
        totalDevices: devices.length,
        successCount,
        failureCount,
        invalidTokens: invalidTokens.length,
      },
      "Bulk push notification completed",
    );

    return {
      notificationId: notification.id,
      totalDevices: devices.length,
      successCount,
      failureCount,
      invalidTokensDeactivated: invalidTokens.length,
    };
  } catch (error) {
    await db
      .update(notifications)
      .set({
        status: "FAILED",
        updatedAt: new Date(),
      })
      .where(eq(notifications.id, notification.id));

    logger.error(
      {
        err: error,
        notificationId: notification.id,
      },
      "Bulk push notification failed",
    );

    throw new AppError("Unable to send bulk push notification", 502);
  }
};

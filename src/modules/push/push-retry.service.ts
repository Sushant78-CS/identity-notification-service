import { and, asc, eq, isNotNull, lte } from "drizzle-orm";
import { getMessaging } from "firebase-admin/messaging";

import { db } from "../../database/client";
import {
  deviceTokens,
  notifications,
  notificationDeliveries,
} from "../../database/schema";
import { logger } from "../../config/logger";

import { PUSH_RETRY_CONFIG, RETRYABLE_FCM_ERRORS } from "./push.constants";

export const processPendingRetries = async () => {
  const now = new Date();

  // Find failed deliveries whose retry time has arrived.
  const pendingRetries = await db
    .select({
      deliveryId: notificationDeliveries.id,
      notificationId: notifications.id,
      deviceId: deviceTokens.id,
      token: deviceTokens.token,
      retryCount: notificationDeliveries.retryCount,
      title: notifications.title,
      body: notifications.body,
      data: notifications.data,
    })
    .from(notificationDeliveries)
    .innerJoin(
      notifications,
      eq(notificationDeliveries.notificationId, notifications.id),
    )
    .innerJoin(
      deviceTokens,
      eq(notificationDeliveries.deviceTokenId, deviceTokens.id),
    )
    .where(
      and(
        eq(notificationDeliveries.status, "FAILED"),
        eq(deviceTokens.isActive, true),
        isNotNull(notificationDeliveries.nextRetryAt),
        lte(notificationDeliveries.nextRetryAt, now),
      ),
    )
    .orderBy(asc(notificationDeliveries.nextRetryAt))
    .limit(100);

  let successCount = 0;
  let failureCount = 0;
  let invalidTokensDeactivated = 0;

  for (const delivery of pendingRetries) {
    const nextAttempt = delivery.retryCount + 1;
    const attemptedAt = new Date();

    try {
      const messageId = await getMessaging().send({
        token: delivery.token,
        notification: {
          title: delivery.title,
          body: delivery.body,
        },
        ...(delivery.data
          ? { data: delivery.data as Record<string, string> }
          : {}),
        android: {
          priority: "high",
          notification: {
            sound: "default",
          },
        },
      });

      await db
        .update(notificationDeliveries)
        .set({
          status: "SENT",
          retryCount: nextAttempt,
          fcmMessageId: messageId,
          errorCode: null,
          errorMessage: null,
          nextRetryAt: null,
          lastAttemptAt: attemptedAt,
          sentAt: attemptedAt,
        })
        .where(eq(notificationDeliveries.id, delivery.deliveryId));

      successCount++;

      logger.info(
        {
          deliveryId: delivery.deliveryId,
          attempt: nextAttempt,
          messageId,
        },
        "Notification retry succeeded",
      );
    } catch (error) {
      const firebaseError = error as {
        code?: string;
        message?: string;
      };

      const errorCode = firebaseError.code ?? "unknown";
      const errorMessage = firebaseError.message ?? "Unknown Firebase error";

      const isRetryable = RETRYABLE_FCM_ERRORS.includes(
        errorCode as (typeof RETRYABLE_FCM_ERRORS)[number],
      );

      const isInvalidToken =
        errorCode === "messaging/invalid-registration-token" ||
        errorCode === "messaging/registration-token-not-registered";

      if (isInvalidToken) {
        await db
          .update(deviceTokens)
          .set({
            isActive: false,
            updatedAt: attemptedAt,
          })
          .where(eq(deviceTokens.id, delivery.deviceId));

        invalidTokensDeactivated++;
      }

      const shouldRetry =
        isRetryable && nextAttempt < PUSH_RETRY_CONFIG.MAX_ATTEMPTS;

      const nextRetryAt = shouldRetry
        ? new Date(
            attemptedAt.getTime() +
              PUSH_RETRY_CONFIG.RETRY_DELAYS[nextAttempt]!,
          )
        : null;

      await db
        .update(notificationDeliveries)
        .set({
          status: "FAILED",
          retryCount: nextAttempt,
          errorCode,
          errorMessage,
          nextRetryAt,
          lastAttemptAt: attemptedAt,
        })
        .where(eq(notificationDeliveries.id, delivery.deliveryId));

      failureCount++;

      logger.warn(
        {
          deliveryId: delivery.deliveryId,
          attempt: nextAttempt,
          errorCode,
          willRetry: shouldRetry,
        },
        "Notification retry failed",
      );
    }
  }

  const result = {
    processedCount: pendingRetries.length,
    successCount,
    failureCount,
    invalidTokensDeactivated,
  };

  logger.info(result, "Notification retry processing completed");

  return result;
};

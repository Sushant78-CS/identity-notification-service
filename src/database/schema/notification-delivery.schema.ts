import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  pgEnum,
  index,
  uniqueIndex,
  integer,
} from "drizzle-orm/pg-core";

import { notifications } from "./notification.schema";
import { deviceTokens } from "./device-token.schema";

export const notificationDeliveryStatusEnum = pgEnum(
  "notification_delivery_status",
  ["PENDING", "SENT", "FAILED"],
);

export const notificationDeliveries = pgTable(
  "notification_deliveries",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    notificationId: uuid("notification_id")
      .notNull()
      .references(() => notifications.id, {
        onDelete: "cascade",
      }),

    userId: varchar("user_id", { length: 100 }).notNull(),

    deviceTokenId: uuid("device_token_id").references(() => deviceTokens.id, {
      onDelete: "set null",
    }),

    status: notificationDeliveryStatusEnum("status")
      .notNull()
      .default("PENDING"),

    fcmMessageId: varchar("fcm_message_id", { length: 255 }),

    errorCode: varchar("error_code", { length: 150 }),

    errorMessage: text("error_message"),

    retryCount: integer("retry_count").notNull().default(0),

    nextRetryAt: timestamp("next_retry_at", {
      withTimezone: true,
    }),

    lastAttemptAt: timestamp("last_attempt_at", {
      withTimezone: true,
    }),

    sentAt: timestamp("sent_at", {
      withTimezone: true,
    }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("notification_deliveries_notification_idx").on(table.notificationId),

    index("notification_deliveries_user_idx").on(table.userId),

    index("notification_deliveries_status_idx").on(table.status),

    index("notification_deliveries_next_retry_idx").on(
      table.status,
      table.nextRetryAt,
    ),

    uniqueIndex("notification_deliveries_notification_device_unique").on(
      table.notificationId,
      table.deviceTokenId,
    ),
  ],
);

export type NotificationDelivery = typeof notificationDeliveries.$inferSelect;

export type NewNotificationDelivery =
  typeof notificationDeliveries.$inferInsert;

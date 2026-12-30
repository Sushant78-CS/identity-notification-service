import {
  pgTable,
  uuid,
  varchar,
  text,
  jsonb,
  timestamp,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";

export const notificationTypeEnum = pgEnum("notification_type", [
  "ANNOUNCEMENT",
  "ATTENDANCE",
  "LAB_BOOK",
  "GENERAL",
]);

export const notificationStatusEnum = pgEnum("notification_status", [
  "PENDING",
  "PROCESSING",
  "SENT",
  "FAILED",
]);

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    // Identity user ID who initiated the notification, if applicable
    createdBy: varchar("created_by", { length: 100 }),

    type: notificationTypeEnum("type").notNull(),

    title: varchar("title", { length: 100 }).notNull(),

    body: varchar("body", { length: 500 }).notNull(),

    // Additional data for app navigation or actions
    data: jsonb("data").$type<Record<string, string>>(),

    status: notificationStatusEnum("status").notNull().default("PENDING"),

    scheduledAt: timestamp("scheduled_at", {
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

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("notifications_status_idx").on(table.status),

    index("notifications_created_at_idx").on(table.createdAt),

    index("notifications_type_idx").on(table.type),
  ],
);

export type Notification = typeof notifications.$inferSelect;

export type NewNotification = typeof notifications.$inferInsert;

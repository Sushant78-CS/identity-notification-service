import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  timestamp,
  pgEnum,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const devicePlatformEnum = pgEnum("device_platform", ["ANDROID", "IOS"]);

export const deviceTokens = pgTable(
  "device_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    // ID of the user from the Identity backend
    userId: varchar("user_id", { length: 100 }).notNull(),

    // FCM registration token
    token: text("token").notNull(),

    platform: devicePlatformEnum("platform").notNull(),

    // Whether this device can receive notifications
    isActive: boolean("is_active").notNull().default(true),

    // Optional device identification
    deviceName: varchar("device_name", { length: 100 }),

    lastSeenAt: timestamp("last_seen_at", {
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
    uniqueIndex("device_tokens_token_unique").on(table.token),

    index("device_tokens_user_id_idx").on(table.userId),

    index("device_tokens_user_active_idx").on(table.userId, table.isActive),
  ],
);

export type DeviceToken = typeof deviceTokens.$inferSelect;

export type NewDeviceToken = typeof deviceTokens.$inferInsert;

import { z } from "zod";

export const sendPushNotificationSchema = z.object({
  token: z.string().trim().min(1, "Device token is required"),

  title: z.string().trim().min(1).max(100),

  body: z.string().trim().min(1).max(500),

  data: z.record(z.string(), z.string()).optional(),
});

export type SendPushNotificationRequest = z.infer<
  typeof sendPushNotificationSchema
>;

export const sendBulkPushNotificationSchema = z.object({
  createdBy: z.string().trim().min(1).max(100),

  userIds: z
    .array(z.string().trim().min(1))
    .min(1, "At least one recipient is required")
    .max(1000, "Maximum 1000 recipients allowed"),

  type: z.enum(["ANNOUNCEMENT", "ATTENDANCE", "LAB_BOOK", "GENERAL"]),

  title: z.string().trim().min(1).max(100),

  body: z.string().trim().min(1).max(500),

  data: z.record(z.string(), z.string()).optional(),
});

export type SendBulkPushNotificationRequest = z.infer<
  typeof sendBulkPushNotificationSchema
>;

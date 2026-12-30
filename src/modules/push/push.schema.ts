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

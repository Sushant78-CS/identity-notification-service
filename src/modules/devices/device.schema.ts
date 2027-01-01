import { z } from "zod";

export const registerDeviceSchema = z.object({
  userId: z.coerce.string().trim().min(1, "User ID is required"),
  token: z.string().trim().min(1, "Device token is required").max(4096),
  platform: z.enum(["ANDROID", "IOS"]),
  deviceName: z.string().trim().max(100).optional().nullable(),
});

export type RegisterDeviceRequest = z.infer<typeof registerDeviceSchema>;

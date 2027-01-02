import { z } from "zod";

export const registerDeviceSchema = z.object({
  userId: z.coerce.string().trim().min(1, "User ID is required"),
  token: z.string().trim().min(1, "Device token is required").max(4096),
  platform: z.enum(["ANDROID", "IOS"]),
  deviceName: z.string().trim().max(100).optional().nullable(),
});

export const deactivateDeviceSchema = z.object({
  userId: z.coerce.string().trim().min(1, "User ID is required"),
  token: z.string().trim().min(1, "Device token is required").max(4096),
});

export const deactivateAllDevicesSchema = z.object({
  userId: z.coerce.string().trim().min(1, "User ID is required"),
});

export type RegisterDeviceRequest = z.infer<typeof registerDeviceSchema>;

export type DeactivateDeviceRequest = z.infer<typeof deactivateDeviceSchema>;

export type DeactivateAllDevicesRequest = z.infer<
  typeof deactivateAllDevicesSchema
>;

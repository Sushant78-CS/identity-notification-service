import { eq } from "drizzle-orm";

import { db } from "../../database/client";
import { deviceTokens } from "../../database/schema";
import type { RegisterDeviceRequest } from "./device.schema";

export const registerDevice = async (request: RegisterDeviceRequest) => {
  const now = new Date();

  const [device] = await db
    .insert(deviceTokens)
    .values({
      userId: request.userId,
      token: request.token,
      platform: request.platform,
      deviceName: request.deviceName ?? null,
      isActive: true,
      lastSeenAt: now,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: deviceTokens.token,
      set: {
        userId: request.userId,
        platform: request.platform,
        deviceName: request.deviceName ?? null,
        isActive: true,
        lastSeenAt: now,
        updatedAt: now,
      },
    })
    .returning({
      id: deviceTokens.id,
      userId: deviceTokens.userId,
      platform: deviceTokens.platform,
      isActive: deviceTokens.isActive,
    });

  return device;
};

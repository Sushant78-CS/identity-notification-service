import { and, eq } from "drizzle-orm";

import { db } from "../../database/client";
import { deviceTokens } from "../../database/schema";

import type {
  RegisterDeviceRequest,
  DeactivateDeviceRequest,
  DeactivateAllDevicesRequest,
} from "./device.schema";

// Register or reactivate a device.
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

// Deactivate one device belonging to a user.
export const deactivateDevice = async (request: DeactivateDeviceRequest) => {
  const [device] = await db
    .update(deviceTokens)
    .set({
      isActive: false,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(deviceTokens.userId, request.userId),
        eq(deviceTokens.token, request.token),
        eq(deviceTokens.isActive, true),
      ),
    )
    .returning({
      id: deviceTokens.id,
      userId: deviceTokens.userId,
      isActive: deviceTokens.isActive,
    });

  return {
    deactivated: Boolean(device),
    device: device ?? null,
  };
};

// Deactivate all devices belonging to a user.
export const deactivateAllDevices = async (
  request: DeactivateAllDevicesRequest,
) => {
  const devices = await db
    .update(deviceTokens)
    .set({
      isActive: false,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(deviceTokens.userId, request.userId),
        eq(deviceTokens.isActive, true),
      ),
    )
    .returning({
      id: deviceTokens.id,
    });

  return {
    deactivatedCount: devices.length,
  };
};

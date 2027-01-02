import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";

import {
  registerDeviceSchema,
  deactivateDeviceSchema,
  deactivateAllDevicesSchema,
} from "./device.schema";

import {
  registerDevice,
  deactivateDevice,
  deactivateAllDevices,
} from "./device.service";

const router = Router();

// Register or reactivate a device.
router.post(
  "/register",
  validate(registerDeviceSchema),
  async (req, res, next) => {
    try {
      const device = await registerDevice(req.body);

      res.status(201).json({
        success: true,
        message: "Device registered successfully",
        data: device,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Deactivate one device.
router.post(
  "/deactivate",
  validate(deactivateDeviceSchema),
  async (req, res, next) => {
    try {
      const result = await deactivateDevice(req.body);

      res.status(200).json({
        success: true,
        message: result.deactivated
          ? "Device deactivated successfully"
          : "No active matching device found",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Deactivate all devices belonging to a user.
router.post(
  "/deactivate-all",
  validate(deactivateAllDevicesSchema),
  async (req, res, next) => {
    try {
      const result = await deactivateAllDevices(req.body);

      res.status(200).json({
        success: true,
        message: "Device deactivation completed",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
);

export default router;

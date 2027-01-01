import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";
import { registerDeviceSchema } from "./device.schema";
import { registerDevice } from "./device.service";

const router = Router();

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

export default router;

import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";
import { sendEmailSchema } from "./email.schema";
import { sendEmail } from "./email.service";
import { renderEmailTemplate } from "./email-template.service";

const router = Router();

router.post("/send", validate(sendEmailSchema), async (req, res, next) => {
  try {
    const request = req.body;

    const html = renderEmailTemplate(request);

    const result = await sendEmail({
      to: request.to,
      subject: request.subject,
      text: "text" in request ? request.text : undefined,
      html,
    });

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

export default router;

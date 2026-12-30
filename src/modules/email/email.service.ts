import nodemailer from "nodemailer";

import { env } from "../../config/env";
import { logger } from "../../config/logger";
import { AppError } from "../../utils/app-error";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_SECURE,

  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

interface SendEmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export const sendEmail = async ({
  to,
  subject,
  text,
  html,
}: SendEmailOptions) => {
  if (!env.EMAIL_CONFIGURED) {
    throw new AppError("Email service is not configured", 503);
  }

  try {
    const result = await transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject,
      ...(text ? { text } : {}),
      ...(html ? { html } : {}),
    });

    logger.info(
      {
        messageId: result.messageId,
      },
      "Email sent successfully",
    );

    return {
      messageId: result.messageId,
    };
  } catch (error) {
    logger.error({ err: error }, "Failed to send email");

    throw new AppError("Unable to send email", 502);
  }
};

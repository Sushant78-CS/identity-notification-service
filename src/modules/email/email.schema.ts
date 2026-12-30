import { z } from "zod";

const commonFields = {
  to: z.email("Please provide a valid recipient email"),
  subject: z.string().trim().min(1).max(200),
};

const plainEmailSchema = z.object({
  ...commonFields,
  text: z.string().trim().min(1).max(10000),
});

const welcomeEmailSchema = z.object({
  ...commonFields,
  template: z.literal("welcome"),
  recipientName: z.string().trim().min(1).max(100),
});

const activationEmailSchema = z.object({
  ...commonFields,
  template: z.literal("activation"),
  recipientName: z.string().trim().min(1).max(100),
  activationUrl: z.url(),
  expiresIn: z.string().trim().min(1).max(50),
});

const passwordResetEmailSchema = z.object({
  ...commonFields,
  template: z.literal("password-reset"),
  recipientName: z.string().trim().min(1).max(100),
  resetUrl: z.url(),
  expiresIn: z.string().trim().min(1).max(50),
});

export const sendEmailSchema = z.union([
  plainEmailSchema,
  welcomeEmailSchema,
  activationEmailSchema,
  passwordResetEmailSchema,
]);

export type SendEmailRequest = z.infer<typeof sendEmailSchema>;

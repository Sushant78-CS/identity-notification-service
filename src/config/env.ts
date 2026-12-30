const nodeEnv = process.env.NODE_ENV || "development";
const port = Number(process.env.PORT) || 3000;
const serviceName = process.env.SERVICE_NAME || "identity-notification-service";

if (!["development", "production", "test"].includes(nodeEnv)) {
  throw new Error(`Invalid NODE_ENV: ${nodeEnv}`);
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

const smtpHost = process.env.SMTP_HOST || "";
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpSecure = process.env.SMTP_SECURE === "true";
const smtpUser = process.env.SMTP_USER || "";
const smtpPass = process.env.SMTP_PASS || "";
const emailFrom = process.env.EMAIL_FROM || "";

const emailConfigured = Boolean(smtpHost && smtpUser && smtpPass && emailFrom);
const serviceApiKey = process.env.SERVICE_API_KEY || "";

export const env = {
  NODE_ENV: nodeEnv as "development" | "production" | "test",
  PORT: port,
  SERVICE_NAME: serviceName,
  SMTP_HOST: smtpHost,
  SMTP_PORT: smtpPort,
  SMTP_SECURE: smtpSecure,
  SMTP_USER: smtpUser,
  SMTP_PASS: smtpPass,
  EMAIL_FROM: emailFrom,
  EMAIL_CONFIGURED: emailConfigured,
  SERVICE_API_KEY: serviceApiKey,
  FIREBASE_SERVICE_ACCOUNT_PATH:
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH || "",
};

export const PUSH_RETRY_CONFIG = {
  MAX_ATTEMPTS: 3,

  // Delay before each retry, in milliseconds.
  RETRY_DELAYS: [
    60 * 1000, // 1 minute
    2 * 60 * 1000, // 2 minutes
    4 * 60 * 1000, // 4 minutes
  ],

  BATCH_SIZE: 500,
} as const;

export const RETRYABLE_FCM_ERRORS = [
  "messaging/server-unavailable",
  "messaging/internal-error",
  "messaging/unknown-error",
  "messaging/message-rate-exceeded",
  "messaging/device-message-rate-exceeded",
] as const;

export const PERMANENT_FCM_ERRORS = [
  "messaging/invalid-registration-token",
  "messaging/registration-token-not-registered",
  "messaging/invalid-argument",
] as const;

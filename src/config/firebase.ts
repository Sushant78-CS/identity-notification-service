import { cert, getApps, initializeApp } from "firebase-admin/app";

import { env } from "./env";
import { logger } from "./logger";

if (!env.FIREBASE_SERVICE_ACCOUNT_PATH) {
  throw new Error("Firebase service account path is not configured");
}

export const firebaseApp =
  getApps()[0] ??
  initializeApp({
    credential: cert(env.FIREBASE_SERVICE_ACCOUNT_PATH),
  });

logger.info("Firebase Admin SDK initialized successfully");

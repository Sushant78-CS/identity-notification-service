import { logger } from "../config/logger";
import { processPendingRetries } from "../modules/push/push-retry.service";

const SCHEDULER_INTERVAL = 5 * 60 * 1000; // 5 minutes

let schedulerTimer: ReturnType<typeof setInterval> | null = null;
let isRunning = false;

const runScheduledJobs = async () => {
  if (isRunning) {
    logger.warn("Previous scheduler cycle is still running. Skipping.");
    return;
  }

  isRunning = true;

  try {
    logger.info("Starting scheduled notification jobs");

    const retryResult = await processPendingRetries();

    logger.info({ retryResult }, "Scheduled notification jobs completed");
  } catch (error) {
    logger.error({ err: error }, "Scheduled notification jobs failed");
  } finally {
    isRunning = false;
  }
};

export const startScheduler = () => {
  if (schedulerTimer) {
    logger.warn("Notification scheduler is already running");
    return;
  }

  logger.info("Starting notification scheduler");

  // Run once immediately.
  void runScheduledJobs();

  // Then run every 5 minutes.
  schedulerTimer = setInterval(() => {
    void runScheduledJobs();
  }, SCHEDULER_INTERVAL);
};

export const stopScheduler = () => {
  if (!schedulerTimer) {
    return;
  }

  clearInterval(schedulerTimer);
  schedulerTimer = null;

  logger.info("Notification scheduler stopped");
};

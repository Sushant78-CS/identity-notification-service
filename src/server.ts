import app from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { startScheduler, stopScheduler } from "./scheduler/scheduler";
import "./config/firebase";

const server = app.listen(env.PORT, () => {
  logger.info(
    {
      port: env.PORT,
      environment: env.NODE_ENV,
    },
    `${env.SERVICE_NAME} started successfully`,
  );

  // Start background notification jobs.
  startScheduler();
});

const shutdown = (signal: string) => {
  logger.info(`${signal} received. Starting graceful shutdown...`);

  // Stop scheduled jobs.
  stopScheduler();

  // Close the HTTP server.
  server.close((error) => {
    if (error) {
      logger.error({ err: error }, "Error while closing HTTP server");
      process.exitCode = 1;
      return;
    }

    logger.info("HTTP server closed successfully");
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

import app from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import "./config/firebase";

app.listen(env.PORT, () => {
  logger.info(
    {
      port: env.PORT,
      environment: env.NODE_ENV,
    },
    `${env.SERVICE_NAME} started successfully`,
  );
});

import e from "express";
import helmet from "helmet";
import cors from "cors";

import healthRoutes from "./modules/health/health.routes";
import { notFoundMiddleware } from "./middleware/not-found.middleware";
import { errorMiddleWare } from "./middleware/error.middleware";
import { requestLogger } from "./middleware/request-logger.middleware";
import emailRoutes from "./modules/email/email.routes";
import { serviceAuth } from "./middleware/service-auth.middleware";
import pushRoutes from "./modules/push/push.routes";
import deviceRoutes from "./modules/devices/device.routes";

const app = e();

app.use(helmet());
app.use(cors());
app.use(e.json());
app.use(requestLogger);

app.use("/health", healthRoutes);
app.use("/api/v1/emails", serviceAuth, emailRoutes);
app.use("/api/v1/push", serviceAuth, pushRoutes);
app.use("/api/v1/devices", serviceAuth, deviceRoutes);

app.use(notFoundMiddleware);

app.use(errorMiddleWare);

export default app;

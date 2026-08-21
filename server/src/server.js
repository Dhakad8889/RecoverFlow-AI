import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";

app.listen(env.port, () => {
  logger.info(`RecoverFlow AI server running on http://localhost:${env.port}`);
});

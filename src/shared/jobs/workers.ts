import "module-alias/register";
import logger from "@config/logger";

function setUpWorkers() {
  logger.info("[workers] Workers are listening for jobs...");
}

setUpWorkers();

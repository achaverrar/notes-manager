import "module-alias/register";
import logger from "@config/logger";
import { createWorker } from "@job/job.helpers";
import { QueueName } from "@type/job.types";
import { noteServices } from "@job/services";

function setUpWorkers() {
  createWorker(QueueName.NOTES, noteServices);

  logger.info("[workers] Workers are listening for jobs...");
}

setUpWorkers();

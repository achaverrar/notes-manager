import { Job, Queue, Worker } from "bullmq";
import { connectionOptions as connection } from "@config/redis.connection";
import logger from "@config/logger";
import { JobName, QueueName, ServiceMap } from "@type/job.types";

export function generateJobId<T>(jobName: JobName, uniqueId: T) {
  return `${jobName}-${uniqueId}`;
}

export function createWorker<T>(name: QueueName, services: ServiceMap<T>) {
  const processor = createProcessor(services);
  const worker = new Worker(name, processor, { connection });

  worker.on("active", (job) => {
    logger.info(`[${name} worker] Starting '${job.name}' with ID: '${job.id}'`);
  });

  worker.on("completed", (job, result) => {
    logger.info(
      `[${name} worker] Job '${job.id}' completed with result: ${result}`
    );
  });

  worker.on("failed", (job, err: Error) => {
    logger.error(
      `[${name} worker] Job '${job?.id}' failed with error: ${err.message}`
    );
  });
}

function createProcessor<T>(services: ServiceMap<T>) {
  return async function (job: Job) {
    const service = services[job.name];
    if (!service) {
      throw new Error(`No processor found for job name: '${job.name}'`);
    }
    return await service.process(job);
  };
}

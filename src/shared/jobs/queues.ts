import { Queue } from "bullmq";
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";
import { connectionOptions as connection } from "@config/redis.connection";
import { QueueName } from "@type/job.types";

export const dashboardPath = "/jobs";

const bullboardQueues: BullMQAdapter[] = [];

// TODO: Create queues here

/*eslint-disable-next-line @typescript-eslint/no-unused-vars */
function createQueue(name: QueueName) {
  const newQueue = new Queue(name, {
    connection,
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000 * 60 * 5, // 5 minutes
      },
      removeOnComplete: true,
      removeOnFail: false,
    },
  });

  bullboardQueues.push(new BullMQAdapter(newQueue));

  return newQueue;
}

export function setUpBullBoard() {
  const serverAdapter = new ExpressAdapter();
  serverAdapter.setBasePath(dashboardPath);

  createBullBoard({
    queues: bullboardQueues,
    serverAdapter,
    options: {
      uiConfig: {
        boardTitle: "Notes Manager - Lime AI",
      },
    },
  });

  return serverAdapter;
}

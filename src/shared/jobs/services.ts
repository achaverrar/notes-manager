import prisma from "@config/prisma.connection";
import { Job } from "bullmq";
import { JobName, Service, ServiceMap } from "@type/job.types";
import { notesQueue } from "@job/queues";
import { generateJobId } from "./job.helpers";
import logger from "@config/logger";
import { io } from "@root/app";

export interface SummarizeNotePayload {
  noteId: number;
}

export const summarizeNoteContent: Service<SummarizeNotePayload> = {
  enqueue: async (noteId) => {
    await notesQueue.add(JobName.SUMMARIZE_TEXT, noteId, {
      jobId: generateJobId(JobName.SUMMARIZE_TEXT, noteId),
    });
  },
  process: async (job: Job<SummarizeNotePayload>) => {
    logger.info("[note:worker] ");

    const note = await prisma.note.findUniqueOrThrow({
      where: { id: job.data.noteId },
      select: { content: true },
    });

    // TODO: generate summary with OpenAI

    io.emit("eventName", {
      noteId: job.data.noteId,
      status: "PROCESSED",
      timestamp: "2025-10-16T14:35:22Z",
    });
    return `Summarized content of note ${job.data.noteId}`;
  },
};

export const noteServices: ServiceMap<SummarizeNotePayload> = {
  [JobName.SUMMARIZE_TEXT]: summarizeNoteContent,
};

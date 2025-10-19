import { Job } from "bullmq";

export enum QueueName {
  NOTES = "notes",
}

export enum JobName {
  TRANSCRIBE_AUDIO = "transcribe-audio",
  SUMMARIZE_TEXT = "summarize-text",
}

export type JobResult = string;

export interface Service<TJobPayload = unknown> {
  enqueue: (data?: TJobPayload) => Promise<void | Job<TJobPayload, JobResult>>;
  process: (job: Job<TJobPayload, JobResult>) => Promise<JobResult>;
}

export type ServiceMap<T = unknown> = Record<string, Service<T>>;

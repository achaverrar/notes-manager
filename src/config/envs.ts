import { z } from "zod";

enum LogLevel {
  //      level       priority
  error = "error", //     0
  warn = "warn", //       1
  info = "info", //       2
  http = "http", //       3
  verbose = "verbose", // 4
  debug = "debug", //     5
  silly = "silly", //     6
}

const envSchema = z.object({
  NODE_ENV: z.enum(["dev", "test", "prod"]).default("dev"),
  SERVER_PORT: z
    .preprocess(
      (value) => (value === undefined ? undefined : Number(value)),
      z.number().int()
    )
    .default(3000),
  LOG_LEVEL: z.enum(LogLevel).default(LogLevel.http),
  POSTGRES_DBNAME: z.string().min(1, "POSTGRES_DBNAME is required"),
  POSTGRES_USERNAME: z.string().min(1, "POSTGRES_USERNAME is required"),
  POSTGRES_PASSWORD: z.string().min(1, "POSTGRES_PASSWORD is required"),
  DATABASE_URL: z.url("DATABASE_URL must be a valid URL"),
  REDIS_URL: z.url("REDIS_URL must be a valid URL"),
  OPENAI_API_KEY: z.string().min(1, "OPENAI_API_KEY is required"),
  OPENAI_SUMMARIZE_MODEL: z
    .string()
    .min(1, "OPENAI_SUMMARIZE_MODEL is required"),
  OPENAI_TRANSCRIBE_MODEL: z
    .string()
    .min(1, "OPENAI_TRANSCRIBE_MODEL is required"),
  CLIENT_URL: z.url("CLIENT_URL must be a valid URL"),
});

const envs = envSchema.parse(process.env);

export default envs;

import winston from "winston";
import envs from "@config/envs";

const logger = winston.createLogger({
  level: envs.LOG_LEVEL, // logs all messages with chosen priority and "lower"
  format: winston.format.combine(
    winston.format.errors({ stack: true }),
    winston.format.timestamp({
      format: "YYYY-MM-DD hh:mm:ss.SSS A",
    }),
    winston.format.printf(
      ({ timestamp, level, message, logMetadata, stack }) => {
        return `${timestamp} ${level}: ${logMetadata || "-"} ${message} ${stack || ""}`;
      },
    ),
  ),
  transports: [new winston.transports.Console()],
});

export default logger;

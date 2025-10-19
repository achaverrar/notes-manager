import { createClient } from "redis";
import envs from "@config/envs";

export const connectionOptions = {
  url: envs.REDIS_URL,
};

export function connectToRedis() {
  const client = createClient(connectionOptions);
  return client.connect();
}

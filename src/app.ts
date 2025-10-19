import "module-alias/register";
import { createServer } from "@root/server";
import envs from "@config/envs";
import logger from "@config/logger";
import { createSocketIoConnection } from "@config/socket.io.connection";

const server = createServer();
export const io = createSocketIoConnection(server);

server.listen(envs.SERVER_PORT, () => {
  const serverOn =
    envs.NODE_ENV !== "prod"
      ? `http://localhost:${envs.SERVER_PORT}`
      : envs.SERVER_PORT;

  logger.info(`Server has started with process ID: ${process.pid}`);
  logger.info(`Server running on ${serverOn}`);
});

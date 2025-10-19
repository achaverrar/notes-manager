import { Server } from "socket.io";
import http from "http";
import envs from "@config/envs";

export function createSocketIoConnection(httpServer: http.Server) {
  return new Server(httpServer, {
    cors: { origin: envs.CLIENT_URL },
  });
}

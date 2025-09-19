import express, { json, urlencoded, Request, Response } from "express";
import cors from "cors";
import http from "http";
import compression from "compression";
import envs from "@config/envs";
import morganMiddleware from "@middleware/morgan.middleware";
import errorHandler from "@middleware/error.handler.middleware";
import { dashboardPath, setUpBullBoard } from "@job/queues";
import v1 from "@root/routes.v1";
import notFoundHandler from "@middleware/not.found.handler.middleware";

export const createServer = () => {
  const app = express();
  app
    .disable("x-powered-by")
    .use(compression())
    .use(morganMiddleware)
    .use(urlencoded({ extended: true, limit: "10mb" }))
    .use(json({ limit: "10mb" }))
    .use(
      cors({
        origin: envs.CLIENT_URL,
        credentials: true,
        optionsSuccessStatus: 200,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      })
    );

  const bullboard = setUpBullBoard();
  app.use(dashboardPath, bullboard.getRouter());

  app.get("/health", (_req: Request, res: Response) => {
    res.json({ ok: true, environment: envs.NODE_ENV });
  });

  app.use("/api/v1", v1);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return http.createServer(app);
};

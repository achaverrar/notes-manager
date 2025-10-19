import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import CustomError from "@global/CustomError";
import envs from "@config/envs";
import { FailOrErrorResBody } from "@type/response.body.types";

export default function errorHandler(
  error: unknown,
  _req: Request,
  res: Response<FailOrErrorResBody>,
  _next: NextFunction
) {
  const showTrace = envs.NODE_ENV !== "prod";

  if (error instanceof ZodError) {
    res.status(400).json({
      status: "fail",
      message: "Validation Error",
      data: error.issues.map((issue) => ({
        message: issue.message,
        field: issue.path.join("."),
      })),
      ...(showTrace && { stack: error.stack }),
    });
  } else if (error instanceof CustomError) {
    res.status(error.statusCode).json({
      message: error.message,
      status: error.status,
      ...(showTrace && { stack: error.stack }),
    });
  } else {
    res.status(500).json({
      message: "Server Error",
      status: "error",
      ...(showTrace && error instanceof Error && { stack: error.stack }),
    });
  }
}

import { Request, Response, NextFunction } from "express";
import CustomError from "@global/CustomError";

const methodNotAllowedHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.setHeader("Allow", getAllowedMethods(req));
  const message = `${req.method} requests aren't allowed on ${req.originalUrl}`;
  next(CustomError.methodNotAllowed(message));
};

const getAllowedMethods = (req: Request) => {
  const allowedMethods = [];

  for (const method in req.route.methods) {
    if (method === "get") {
      allowedMethods.push("GET", "HEAD");
    } else if (method === "_all") {
      continue;
    } else {
      allowedMethods.push(method.toUpperCase());
    }
  }
  return allowedMethods.join(", ");
};

export default methodNotAllowedHandler;

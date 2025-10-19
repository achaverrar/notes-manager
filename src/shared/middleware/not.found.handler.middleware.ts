import CustomError from "@global/CustomError";
import { Request, Response, NextFunction } from "express";

const notFoundHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(CustomError.notFound(`The resource '${req.originalUrl}' wasn't found`));
};

export default notFoundHandler;

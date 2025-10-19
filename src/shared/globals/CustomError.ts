import { ResponseStatus, RequestViolation } from "@type/response.body.types";

export default class CustomError extends Error {
  public statusCode: number;
  public status: Exclude<ResponseStatus, "success">;
  public violations: RequestViolation | undefined;

  constructor(
    message: string,
    statusCode: number,
    violations?: RequestViolation,
  ) {
    super(message);

    this.statusCode = statusCode;
    this.status = statusCode < 500 ? "fail" : "error";
    if (violations) {
      this.violations = violations;
    }

    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string, violations?: RequestViolation) {
    return new CustomError(message, 400, violations);
  }

  static unauthorized(message: string) {
    return new CustomError(message, 401);
  }

  static forbidden(message: string) {
    return new CustomError(message, 403);
  }

  static notFound(message: string) {
    return new CustomError(message, 404);
  }

  static methodNotAllowed(message: string) {
    return new CustomError(message, 405);
  }

  static conflict(message: string) {
    return new CustomError(message, 409);
  }

  static tooManyRequests(message: string) {
    return new CustomError(message, 429);
  }

  static internalError(message: string) {
    return new CustomError(message, 500);
  }
}

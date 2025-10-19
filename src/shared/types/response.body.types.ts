export interface RequestViolation {
  field: string;
  message: string;
}

export interface SuccessResBody<T = unknown> {
  status: "success";
  data: T;
}

export interface FailOrErrorResBody<T = unknown> {
  status: Exclude<ResponseStatus, "success">;
  message: string;
  data?: T;
  stack?: string;
}

export type ResponseBody<T = unknown> =
  | SuccessResBody<T>
  | FailOrErrorResBody<T>;

export type ResponseStatus = "success" | "fail" | "error";

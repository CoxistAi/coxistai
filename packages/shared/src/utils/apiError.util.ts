/**
 * Standard Reusable API Operational Error Class
 * Shared across the Monorepo, camelCase format
 */
export class ApiError extends Error {
  public statusCode: number;
  public data: any = null;
  public success: boolean = false;
  public errors: any[];

  constructor(
    statusCode: number,
    message = "Something went wrong",
    errors: any[] = [],
    stack = "",
  ) {
    super(message);
    this.statusCode = statusCode;
    this.message = message;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else if (typeof (Error as any).captureStackTrace === "function") {
      (Error as any).captureStackTrace(this, this.constructor);
    }
  }
}

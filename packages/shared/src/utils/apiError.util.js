/**
 * Standard Reusable API Operational Error Class
 * Shared across the Monorepo, camelCase format
 */
export class ApiError extends Error {
    statusCode;
    data = null;
    success = false;
    errors;
    constructor(statusCode, message = "Something went wrong", errors = [], stack = "") {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors;
        if (stack) {
            this.stack = stack;
        }
        else if (typeof Error.captureStackTrace === "function") {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
//# sourceMappingURL=apiError.util.js.map
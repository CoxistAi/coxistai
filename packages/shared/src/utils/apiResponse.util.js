/**
 * Standard Reusable API Response Helper Class
 * Shared across the Monorepo, camelCase format
 */
export class ApiResponse {
    statusCode;
    data;
    message;
    success;
    constructor(statusCode, data, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }
}
//# sourceMappingURL=apiResponse.util.js.map
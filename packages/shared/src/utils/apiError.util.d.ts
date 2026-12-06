/**
 * Standard Reusable API Operational Error Class
 * Shared across the Monorepo, camelCase format
 */
export declare class ApiError extends Error {
    statusCode: number;
    data: any;
    success: boolean;
    errors: any[];
    constructor(statusCode: number, message?: string, errors?: any[], stack?: string);
}
//# sourceMappingURL=apiError.util.d.ts.map
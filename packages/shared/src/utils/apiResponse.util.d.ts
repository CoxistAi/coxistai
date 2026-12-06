/**
 * Standard Reusable API Response Helper Class
 * Shared across the Monorepo, camelCase format
 */
export declare class ApiResponse<T = any> {
    statusCode: number;
    data: T;
    message: string;
    success: boolean;
    constructor(statusCode: number, data: T, message?: string);
}
//# sourceMappingURL=apiResponse.util.d.ts.map
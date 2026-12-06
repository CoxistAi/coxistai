import type { Request, Response, NextFunction } from "express";
import { ApiError } from "@repo/shared/utils/apiError.util";

export interface NormalizedError {
  statusCode: number;
  message: string;
  errors: unknown[];
}

export type ErrorMapper = (err: unknown) => NormalizedError | null;

const PRISMA_CODE_MAP: Record<string, { statusCode: number; message: string }> = {
  P2002: { statusCode: 409, message: "A record with this value already exists." },
  P2025: { statusCode: 404, message: "Requested record was not found." },
  P2003: { statusCode: 400, message: "Invalid reference to a related record." },
  P1001: { statusCode: 503, message: "Database service is temporarily unavailable." },
  P1002: { statusCode: 503, message: "Database service is temporarily unavailable." },
  P1008: { statusCode: 503, message: "Database request timed out." },
  P1017: { statusCode: 503, message: "Database connection was closed." },
  XX000: { statusCode: 503, message: "Database service is temporarily unavailable." },
};

const customMappers: ErrorMapper[] = [];

/**
 * Register an optional dynamic error mapper evaluated before default normalization.
 */
export function registerErrorMapper(mapper: ErrorMapper): void {
  customMappers.push(mapper);
}

/**
 * Higher-order controller wrapper to avoid boilerplate try-catch blocks.
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>,
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

function resolveError(err: any): NormalizedError {
  for (const mapper of customMappers) {
    const mapped = mapper(err);
    if (mapped) return mapped;
  }

  if (err instanceof ApiError) {
    return {
      statusCode: err.statusCode,
      message: err.message,
      errors: err.errors || [],
    };
  }

  if (
    err instanceof SyntaxError &&
    (err as { status?: unknown }).status === 400 &&
    "body" in err
  ) {
    return { statusCode: 400, message: "Invalid JSON request body.", errors: [] };
  }

  const name = typeof err?.name === "string" ? err.name : "";
  const rawMessage = typeof err?.message === "string" ? err.message : "";
  const code =
    typeof err?.code === "string"
      ? err.code
      : rawMessage.match(/Code:\s*`([A-Z0-9]+)`/)?.[1] ?? "";

  if (
    name.startsWith("PrismaClient") ||
    rawMessage.includes("Invalid `prisma.") ||
    rawMessage.includes("Database error.")
  ) {
    const mapped = PRISMA_CODE_MAP[code];
    if (mapped) return { ...mapped, errors: [] };
    if (name === "PrismaClientValidationError") {
      return { statusCode: 400, message: "Invalid database request parameters.", errors: [] };
    }
    if (
      name === "PrismaClientInitializationError" ||
      /ENOTFOUND|ECONNREFUSED/.test(rawMessage)
    ) {
      return {
        statusCode: 503,
        message: "Database service is temporarily unavailable.",
        errors: [],
      };
    }
    return { statusCode: 500, message: "A database error occurred.", errors: [] };
  }

  const statusCode =
    typeof err?.statusCode === "number"
      ? err.statusCode
      : typeof err?.status === "number"
        ? err.status
        : 500;

  return {
    statusCode,
    message: statusCode >= 500 ? "Internal Server Error" : rawMessage || "Request failed.",
    errors: Array.isArray(err?.errors) ? err.errors : [],
  };
}

/**
 * Global dynamic error-handling middleware.
 */
export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const { statusCode, message, errors } = resolveError(err);

  if (statusCode >= 500) {
    console.error("[API Error]", err);
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors,
    ...(process.env.NODE_ENV === "development" ? { stack: err?.stack } : {}),
  });
};

# Global Dynamic Error Boundary

- **Side:** Backend (`apps/api`)
- **Commit:** `e9268e275e8acef1e7fa7718fdac29df2ac34eed` (immediate baseline, `2026-12-06 20:12:43 +0530`, 13 days ago)
- **Branch:** `api` (`HEAD`, `origin/api`)
- **File:** `apps/api/src/middlewares/error.middleware.ts`
- **Verification Status:** Verified directly from `git show e9268e27:apps/api/src/middlewares/error.middleware.ts`

## Purpose

Ensures frontend clients always receive a clean, predictable JSON error shape without leaking internal Prisma invocation details, SQL, or local filesystem paths.

```json
{
  "success": false,
  "statusCode": 503,
  "message": "Database service is temporarily unavailable.",
  "errors": []
}
```

## Public Exports

- `NormalizedError` — `{ statusCode: number; message: string; errors: unknown[] }`
- `ErrorMapper` — `(err: unknown) => NormalizedError | null`
- `registerErrorMapper(mapper)` — Pushes a custom error translator evaluated before built-in normalization.
- `asyncHandler(fn)` — Wraps async route handlers and forwards rejections to `next`.
- `errorHandler(err, req, res, next)` — Express global error-handling middleware; logs full error server-side when `statusCode >= 500`, includes `stack` only when `NODE_ENV === "development"`.

## Normalization Order (`resolveError`)

1. Registered `customMappers` (returns first non-null result).
2. `err instanceof ApiError` — preserves `statusCode`, `message`, and `errors`.
3. Express malformed JSON `SyntaxError` (`status === 400` and `"body" in err`) → `400` `"Invalid JSON request body."`.
4. Prisma / database errors (matched via `err.name.startsWith("PrismaClient")`, `"Invalid \`prisma."`, or `"Database error."`):
   - Extracts `code` from `err.code` or regex `` /Code:\s*`([A-Z0-9]+)`/ ``.
   - `PRISMA_CODE_MAP`:
     - `P2002` → `409` `"A record with this value already exists."`
     - `P2025` → `404` `"Requested record was not found."`
     - `P2003` → `400` `"Invalid reference to a related record."`
     - `P1001`, `P1002`, `XX000` → `503` `"Database service is temporarily unavailable."`
     - `P1008` → `503` `"Database request timed out."`
     - `P1017` → `503` `"Database connection was closed."`
   - `PrismaClientValidationError` → `400` `"Invalid database request parameters."`
   - `PrismaClientInitializationError` or `/ENOTFOUND|ECONNREFUSED/` → `503` `"Database service is temporarily unavailable."`
   - Other database errors → `500` `"A database error occurred."`
5. Fallback: reads numeric `err.statusCode` or `err.status` (default `500`), masking `5xx` messages as `"Internal Server Error"`.

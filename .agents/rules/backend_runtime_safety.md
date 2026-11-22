---
name: backend-runtime-safety
description: Specific runtime bug-prevention rules for Node.js, Express, Prisma ORM, external API integrations, and OAuth token handling.
---

# Backend Runtime Safety Rules (`apps/api`)

<critical_guardrails>
Any backend code written by the agent must strictly adhere to the following 6 structural rules to ensure zero server crashes, leak-free database operations, and resilient error recovery.
</critical_guardrails>

---

## Rule 1: Mandatory Async Error Catching (`asyncHandler`)

### ⚠️ The Bug:
An unhandled Promise rejection in an Express route handler bypasses standard error flow, leaves HTTP requests hanging until client timeout, and in modern Node.js versions can crash the entire process.

### ✅ The Resilient Structure:
- **Every single route handler** registered on an Express Router must be wrapped with `asyncHandler`.
- Direct `async (req, res) => { ... }` handlers without `asyncHandler` or explicit `try/catch(next)` are strictly prohibited.

```typescript
// ❌ WRONG
router.get("/status", youtubeController.getStatus);

// ✅ RESILIENT
router.get("/status", asyncHandler(youtubeController.getStatus));
```

---

## Rule 2: Strict TypeScript & Optional Properties Alignment

### ⚠️ The Bug:
With `"exactOptionalPropertyTypes": true` enabled in `tsconfig.json`, passing `{ key: undefined }` to a function expecting `{ key?: string }` causes compile-time or runtime type mismatches. Furthermore, accessing optional query parameters from `req.query` without type casting produces runtime undefined bugs.

### ✅ The Resilient Structure:
1. Define optional function parameters explicitly with `| undefined`:
   ```typescript
   params: {
     redirectUri?: string | undefined;
     state?: string | undefined;
     userId?: string | undefined;
   }
   ```
2. In database queries, never pass `undefined` where Prisma expects `null` or omission.

---

## Rule 3: Resilient External API Ingestion (Meta / Google APIs)

### ⚠️ The Bug:
Calling external APIs (e.g. `accounts.google.com`, `graph.facebook.com`) assuming they always respond with valid 200 JSON causes crashes when:
- Rate limits occur (`429 Too Many Requests`).
- Expired tokens return `401 Unauthorized`.
- Network blips return non-JSON error pages (`502 Bad Gateway`).

### ✅ The Resilient Structure:
1. Never parse `.json()` without verifying `res.ok` or wrapping `.json().catch(() => ({}))`.
2. Extract the platform-specific error message cleanly (`err.error?.message || err.error_description || res.statusText`).
3. Throw standardized `ApiError` instances with clear operational status codes.

```typescript
// ✅ RESILIENT EXTERNAL FETCH PATTERN
const res = await fetch(url, { headers });
if (!res.ok) {
  const errData = (await res.json().catch(() => ({}))) as Record<string, any>;
  const msg = errData.error?.message ?? errData.error_description ?? res.statusText;
  throw new ApiError(res.status, `External API failed: ${msg}`, [errData]);
}
const data = await res.json();
```

---

## Rule 4: Database Transactions & Connection Leak Protection

### ⚠️ The Bug:
Concurrent operations (e.g. OAuth token updates, Identity Pill writes) create race conditions, orphaned child records, or connection pool exhaustion when queries fail midway.

### ✅ The Resilient Structure:
1. Use `prisma.$transaction(async (tx) => { ... })` for multi-table updates (e.g. creating/updating `Integration` + `YouTubeIntegration` or `FacebookIntegration`).
2. Utilize `upsert` with explicit compound unique constraints (`userId_platform`, `integrationId_label`) rather than sequential `find` followed by `create`.
3. Never create ad-hoc `new PrismaClient()` instances; always import the cached singleton client from `@/prisma/client`.

---

## Rule 5: Safe Token Encryption & Cipher Integrity

### ⚠️ The Bug:
Encrypting/decrypting sensitive OAuth tokens with corrupted payloads, mismatched keys, or invalid IV lengths crashes the server with unhandled OpenSSL crypto exceptions.

### ✅ The Resilient Structure:
1. Decryption routines must validate ciphertext structure (IV + AuthTag + EncryptedPayload) before invoking crypto functions.
2. Wrap all cipher decipher operations in defensive `try/catch` blocks, throwing clean operational `ApiError(500, "Token decryption failed")` if corrupted.

---

## Rule 6: Absolute Module Resolution & Clean Imports

### ⚠️ The Bug:
Importing with relative traversal (`../../services/...`) or appending `.js` / `.ts` extensions causes module resolution failures depending on runtime execution flags.

### ✅ The Resilient Structure:
1. Always use `@/*` path aliases for all internal backend imports:
   ```typescript
   import { envConfig } from "@/config/env.config";
   import { prisma } from "@/prisma/client";
   import { metaService } from "@/services/meta/meta.service";
   ```
2. Always import shared monorepo packages cleanly without file extensions:
   ```typescript
   import { ApiResponse } from "@repo/shared/utils/apiResponse.util";
   import { ApiError } from "@repo/shared/utils/apiError.util";
   ```
3. Never use constructor parameter properties in shared classes; use standard explicit class fields to remain 100% compliant with standard JavaScript runtimes.

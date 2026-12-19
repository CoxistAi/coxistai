# Backend Bugs, Production Risks & Anti-Patterns (`apps/api`)

Verified directly against the current `apps/api` source files on branch `api` (`5a34146c`).

## Critical Bugs & Data Integrity Risks

### B-01 · No Foreign Key Relations in `schema.prisma`
- **File:** `apps/api/src/prisma/schema.prisma` (lines 48–172)
- **Issue:** Only `YouTubeIntegration`, `InstagramIntegration`, and `FacebookIntegration` declare `@relation` to `Integration`. The following columns are plain `String` fields with **no foreign keys**:
  - `Integration.userId`
  - `IdentityPill.integrationId`
  - `AnalyticsSnapshot.integrationId`
  - `ContentSnapshot.integrationId`
  - `Okr.userId`, `Okr.integrationId`
  - `WeeklySummary.userId`
  - `Subscription.userId`
- **Impact:** Passing a non-existent `userId` to OAuth callback creates orphaned `Integration` rows without error. Deleting a `User` or `Integration` leaves dangling snapshots, OKRs, and pills.
- **Fix:** Add proper Prisma `@relation(..., onDelete: Cascade)` constraints and run a migration.

### B-02 · Unvalidated `userId` Accepted From Body / Unsigned Base64 `state`
- **Files:**
  - `apps/api/src/services/youtube/youtube.service.ts` (lines 54–59, 98–111, 148–150)
  - `apps/api/src/services/meta/meta.service.ts` (lines 69–76, 118–120+)
- **Issue:** `state` is plain base64url-encoded JSON with **no HMAC signature or CSRF nonce**. On callback, `resolvedUserId` is trusted directly (`resolvedUserId ? { id: resolvedUserId } : getOrCreateDefaultUser()`) without checking that the user exists in PostgreSQL.
- **Impact:**
  1. CSRF / account-linking hijack: an attacker can forge a `state` payload linking their channel to another user's `userId`.
  2. Combined with **B-01**, any typo or fake `userId` silently creates orphaned records.
- **Fix:** Sign `state` with HMAC-SHA256 (`crypto.createHmac`) using a server secret and a short-lived nonce. Verify the signature on callback and look up the user in `userRepository.findById()` (or use a single `mockUserMiddleware` during dev).

### B-03 · `ENCRYPTION_KEY` Format Is Never Validated at Startup
- **Files:**
  - `apps/api/src/config/env.config.ts` (line 37)
  - `apps/api/src/utils/encryption.util.ts` (lines 13, 52)
- **Issue:** `envConfig.ENCRYPTION_KEY` only checks truthiness. `encryptToken()` and `decryptToken()` call `Buffer.from(envConfig.ENCRYPTION_KEY, "hex")` assuming it is a **64-character hex string (32 bytes)** for `aes-256-gcm`.
- **Impact:** If an engineer sets a non-hex or wrong-length `ENCRYPTION_KEY`, the server boots normally and crashes later at runtime during OAuth token exchange (`ERR_CRYPTO_INVALID_KEYLEN`).
- **Fix:** Validate `/^[0-9a-fA-F]{64}$/.test(key)` inside `env.config.ts` on startup.

### B-04 · Possible Runtime Crash: `tokenData.scope.split(" ")`
- **File:** `apps/api/src/services/youtube/youtube.service.ts` (line 158)
- **Issue:** `const grantedScopes = tokenData.scope.split(" ");` assumes Google always returns `scope` as a string.
- **Impact:** If `scope` is missing or empty, `exchangeCodeAndSaveIntegration` throws `TypeError: Cannot read properties of undefined (reading 'split')` **after** already exchanging the code.
- **Fix:** Use `typeof tokenData.scope === "string" && tokenData.scope.trim() ? tokenData.scope.split(/\s+/) : []`.

### B-05 · `resolveScopes()` / `normalizedService` Logic Is Dead / Broken
- **File:** `apps/api/src/services/youtube/youtube.service.ts` (lines 48–49)
- **Issue:**
  ```ts
  const normalizedService =
    (service || (state?.toLowerCase().includes("youtube") ? "youtube" : "youtube")).toLowerCase();
  ```
  Both branches of the ternary return `"youtube"`, and `resolvedService` decoded on callback (line 103) is never used.
- **Impact:** Misleading reference code that agents may copy when adding other providers.
- **Fix:** Remove dead branching or explicitly validate allowed services (`"youtube" | "google"`).

### B-06 · Non-Atomic Two-Step Upsert in `YouTubeRepository`
- **File:** `apps/api/src/repositories/youtube/youtube.repository.ts` (lines 54–95)
- **Issue:** `prisma.integration.upsert(...)` and `prisma.youTubeIntegration.upsert(...)` run as two separate queries without `prisma.$transaction(...)`.
- **Impact:** If the second query fails (e.g., DB timeout or constraint error), the parent `Integration` row is left marked `ACTIVE` with **no** `YouTubeIntegration` child row or tokens.
- **Fix:** Wrap both upserts in `prisma.$transaction(async (tx) => { ... })`.

### B-07 · `lastSyncedAt` Set Before Any Data Sync Happens
- **File:** `apps/api/src/repositories/youtube/youtube.repository.ts` (lines 62, 68)
- **Issue:** `lastSyncedAt: new Date()` is set immediately during OAuth connection, even though no `AnalyticsSnapshot` or `ContentSnapshot` sync exists yet.
- **Impact:** Frontend will falsely report the channel as freshly synced when zero metrics have been ingested.
- **Fix:** Leave `lastSyncedAt: null` on initial OAuth connect and update it only inside the actual data sync job/service.

## High-Priority Missing Features & Config Risks

### B-08 · No `IdentityPill` Backend Module or Endpoints
- **Evidence:** `schema.prisma` defines `model IdentityPill`, but there are no routes, controllers, services, or repositories for identity pills anywhere in `apps/api/src/`.
- **Fix:** Add `/api/v1/integrations/:integrationId/pills` (`GET`, `POST`, `DELETE`) backed by Prisma and shared validation (`2–40` chars, blocklist, max `5` pills per integration).

### B-09 · No Token Refresh, Disconnect Route, or Analytics Sync
- **Issue:**
  - `YouTubeRepository.disconnectYouTubeIntegration()` exists (line 102) but is never wired to a `DELETE` route.
  - `decryptToken()` exists in `encryption.util.ts` but is never called anywhere.
  - There is no OAuth token refresh flow using `refreshTokenEnc`.
  - There are no routes/services for `AnalyticsSnapshot`, `ContentSnapshot`, `Okr`, or `WeeklySummary`.

### B-10 · Meta OAuth Reuses `envConfig.GCP_REDIRECT_URI` as Its Default
- **File:** `apps/api/src/services/meta/meta.service.ts` (lines 63, 116)
- **Issue:** Falls back to `envConfig.GCP_REDIRECT_URI` when `redirectUri` is omitted.
- **Fix:** Add a dedicated `META_REDIRECT_URI` (or generic `OAUTH_REDIRECT_URI`) in `env.config.ts`.

### B-11 · Duplicated Mock User Creation Across Repositories
- **Files:** `apps/api/src/repositories/user/user.repository.ts` and `apps/api/src/repositories/youtube/youtube.repository.ts`
- **Issue:** `getOrCreateDefaultUser(email = "creator@coxist.ai", username = "creator")` is duplicated outside `UserRepository`.
- **Fix:** Keep user lookup/creation exclusively in `UserService` / `UserRepository`, and attach the mock user in one `mockUserMiddleware` while real auth is deferred.

### B-12 · `UserService.getUserByEmail` & `createOrGetUser` Minor Issues
- **File:** `apps/api/src/services/user/user.service.ts`
- **Issue:** Email validation only checks `!email.includes("@")` (accepts `"@"` or `"a@"`). `POST /api/v1/users` also overwrites an existing user's `username` on every upsert (`update: { username }`).
- **Fix:** Use a proper email regex (or Zod schema) and avoid overwriting `username` unintentionally on login/lookup.

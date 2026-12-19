# Bugs, Production Risks & Architecture Audit

**Audit Date:** `2026-12-19`  
**Branch Audited:** `api` (`HEAD` at `5a34146c`)  
**Scope:** Mock/dummy user credentials, YouTube OAuth & APIs, frontend↔backend credential connection, Identity Pills, and backend data sync.

## Area-by-Area Health Check

| Area | Current Condition | Verdict |
| --- | --- | --- |
| **Mock / Dummy User** | `YouTubeRepository.getOrCreateDefaultUser()` creates `creator@coxist.ai` (`username: "creator"`) on demand. `POST /api/v1/users` upserts by email with no password. | **Usable for dev, risky structure.** User creation/lookup is duplicated across `user.repository.ts` and `youtube.repository.ts`, and `userId` is never passed from the frontend. |
| **YouTube Feature APIs** | OAuth URL generation, code exchange, channel profile fetch, and status check exist (`apps/api/src/services/youtube/`). | **Incomplete & buggy.** No analytics/video sync endpoints, no token refresh flow, no disconnect route, `tokenData.scope` can crash on `undefined.split()`, and `resolvedService` is ignored on callback. |
| **User Credentials Connecting to App** | Frontend initiates OAuth via `/api/v1/auth/google/url`, receives callback at `apps/app/src/app/api/v1/credentials/callback/route.ts`, and posts to backend. | **Disconnected.** Frontend never fetches `GET /api/v1/auth/youtube/status`, never displays `?success=` or `?error=` redirect params, never passes `userId`, and keeps hardcoded `INITIAL_PLATFORMS` (`Saffron & Hearth`). |
| **Identity Pills** | Frontend UI + validation (`validateIdentityPill` in `youtubeFormat.util.ts`) exist, and Prisma has `IdentityPill` model (`schema.prisma`). | **UI-only mock (no persistence).** Zero backend routes/controllers/services/repos exist for `IdentityPill`, and `useCredentials` and `useYoutubeDashboard` hold separate, unshared in-memory pill arrays. |
| **Backend Data Sync** | Prisma defines `AnalyticsSnapshot`, `ContentSnapshot`, `Okr`, `WeeklySummary`, and `Subscription`. | **Schema-only (not implemented).** Zero foreign-key relations in `schema.prisma`, no sync jobs/endpoints, `lastSyncedAt` is set on OAuth connect even though no analytics are synced. |

## Detailed Reports

- [backend-bugs-and-errors.md](./backend-bugs-and-errors.md) — `apps/api` bugs, security/integrity flaws, and anti-patterns agents must not replicate
- [frontend-bugs-and-errors.md](./frontend-bugs-and-errors.md) — `apps/app` credential/pill/state disconnects, silent errors, and dead code

## Recommended Target Code Structure (to avoid recurring bugs)

```text
apps/api/src/
├── config/
│   ├── env.config.ts              # Validate ENCRYPTION_KEY length (64 hex chars / 32 bytes), add META_REDIRECT_URI
│   └── swagger.ts
├── middlewares/
│   ├── error.middleware.ts        # Global dynamic error boundary
│   └── mockUser.middleware.ts     # Single source of truth: attaches req.user (default mock user in dev)
├── modules/ (or keep layers cleanly split)
│   ├── user/                      # Only place that creates/queries User rows
│   ├── integration/               # Shared OAuth state signing (HMAC), token encryption, refresh helper
│   ├── youtube/                   # OAuth + Data API + Analytics sync + disconnect
│   ├── meta/                      # OAuth + Page/IG sync + disconnect
│   ├── identityPills/             # GET/POST/DELETE /api/v1/integrations/:id/pills
│   └── sync/                      # AnalyticsSnapshot & ContentSnapshot ingestion
└── prisma/
    └── schema.prisma              # Add proper @relation foreign keys on userId & integrationId

apps/app/src/
├── lib/
│   └── apiClient.ts               # Shared fetch wrapper handling ApiResponse & ApiError consistently
├── hooks/
│   ├── credentials/useCredentials.hook.ts   # Hydrate from GET /api/v1/auth/*/status + handle ?success/?error
│   ├── identityPills/useIdentityPills.hook.ts # Single hook shared by /credentials and /youtube
│   └── youtube/useYoutubeDashboard.hook.ts
```

> **Note for AI Agents:** Do **not** copy the duplicated `getOrCreateDefaultUser`, unverified base64url `state`, hardcoded `INITIAL_PLATFORMS`, or FK-less Prisma models into new features. Treat those as legacy issues tracked in the two files above.

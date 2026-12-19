# Frontend Bugs, Production Risks & Anti-Patterns (`apps/app`)

Verified directly against the current `apps/app/src/` source files on branch `api` (`5a34146c`).

## Critical Bugs & Disconnects

### F-01 · `/credentials` Never Syncs With Backend OAuth Status or Redirect Params
- **File:** `apps/app/src/hooks/credentials/useCredentials.hook.ts` (lines 7–47, 108–143)
- **Issues:**
  1. `platforms` always initializes from hardcoded `INITIAL_PLATFORMS` (`Saffron & Hearth`, YouTube `CONNECTED`, Instagram/Facebook `NOT_CONNECTED`).
  2. Never fetches `GET /api/v1/auth/youtube/status`, `/facebook/status`, or `/instagram/status` on mount.
  3. The Next.js callback route (`apps/app/src/app/api/v1/credentials/callback/route.ts`) redirects to `/credentials?success=<service>_connected` or `/credentials?error=<msg>`, **but `CredentialsView` and `useCredentials` never read those query params**. Users see zero confirmation or error feedback after OAuth returns.
- **Fix:** Hydrate `platforms` from backend status endpoints on mount, and read `searchParams.get("success")` / `searchParams.get("error")` to render a clear inline banner/toast.

### F-02 · Silent Failure When OAuth URL Request Fails
- **File:** `apps/app/src/hooks/credentials/useCredentials.hook.ts` (lines 134–138)
- **Issue:**
  ```ts
  console.error(`Failed to get OAuth URL for ${id}:`, result.message || response.statusText);
  ```
  When the backend is down, returns `500`/`503`, or `META_APP_ID` is missing, the UI shows nothing — the button just stops spinning.
- **Fix:** Store `connectionError` state per platform and render the normalized backend `message` inline on `PlatformCredentialCard`.

### F-03 · Unreachable Dead Code Inside `handleToggleConnection`
- **File:** `apps/app/src/hooks/credentials/useCredentials.hook.ts` (lines 111–165)
- **Issue:** `if (id === "youtube" || id === "instagram" || id === "facebook") { ... return; }` handles **every** member of `PlatformKey`. Lines `143–165` (the mock `CONNECTED -> NEEDS_REAUTH` toggle with `setTimeout(1200)`) are completely unreachable.
- **Fix:** Split `handleConnect(id)` (starts OAuth) and `handleDisconnect(id)` (calls backend disconnect route once added) instead of one misleading toggle function.

### F-04 · Identity Pills Are Pure Local State & Duplicated Across Two Hooks
- **Files:**
  - `apps/app/src/hooks/credentials/useCredentials.hook.ts` (lines 17, 29, 39, 71–106)
  - `apps/app/src/hooks/youtube/useYoutubeDashboard.hook.ts` (lines 79–83)
- **Issue:** Adding or removing a pill on `/credentials` never persists to PostgreSQL, resets on page refresh, and does **not** sync with the pill state inside `/youtube`.
- **Fix:** Once backend `IdentityPill` endpoints exist, replace both local states with a single shared `useIdentityPills(integrationId)` hook backed by the API.

### F-05 · YouTube Dashboard Uses Mock Dataset & Fake Refresh
- **File:** `apps/app/src/hooks/youtube/useYoutubeDashboard.hook.ts` (lines 90–93, 114–119)
- **Issue:**
  - Calls `getYoutubeDashboardData(dateRange, contentType)` (static mock file `src/data/youtube/youtubeAnalytics.data.ts`).
  - `handleRefresh` only runs `await new Promise((resolve) => setTimeout(resolve, 1500))`.
  - `credentialStatus` is hardcoded to `"ACTIVE"`.
- **Note:** Acceptable while building UI, but must be replaced by real backend sync endpoints and gated on real `/api/v1/auth/youtube/status`.

### F-06 · Callback Route Uses `API_BASE_URL` While Client Uses `NEXT_PUBLIC_API_BASE_URL`
- **Files:**
  - `apps/app/src/app/api/v1/credentials/callback/route.ts` (line 40) → `process.env.API_BASE_URL`
  - `apps/app/src/hooks/credentials/useCredentials.hook.ts` (line 116) → `process.env.NEXT_PUBLIC_API_BASE_URL`
- **Impact:** In production/staging, if only one env var is set, either initiating OAuth or completing the callback will silently hit `http://localhost:4000` and fail.
- **Fix:** Document both env vars explicitly in `.env.example` or fall back cleanly with a startup check (`process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL`).

### F-07 · `userId` Is Never Passed From Frontend to OAuth or Callback
- **Files:**
  - `apps/app/src/hooks/credentials/useCredentials.hook.ts` (lines 119–121)
  - `apps/app/src/app/api/v1/credentials/callback/route.ts` (lines 48–53)
- **Impact:** Every OAuth connection silently attaches to the backend's hardcoded default mock user (`creator@coxist.ai`). Fine for single-user local testing, **broken for multi-user testing**.
- **Fix:** Introduce a minimal mock user context/provider (calling `POST /api/v1/users` with a selected mock email, e.g. `creator@coxist.ai`) so the real `userId` flows end-to-end until real authentication replaces it.

## Minor / Merge Risk

### F-08 · Duplicate `<Agentation />` When Merging `api` and `web`
- On `api` (`5a34146c`), `<Agentation />` is rendered in `apps/web/app/layout.tsx`.
- On `web` (`47d52090`), `<Agentation />` is also rendered in `apps/web/app/page.tsx`.
- **Fix:** Keep `<Agentation />` only in `layout.tsx` when merging `web` and `api`.

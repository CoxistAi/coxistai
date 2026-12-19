# Server Entry, Route Map & Shared Package Updates

- **Side:** Backend (`apps/api` + `packages/shared`)
- **Commits:**
  - `5a34146c` (`2026-12-07 20:50:10 +0530`, `api` branch) — formatted `app.use("/docs", ...)` middleware call in `apps/api/src/server.ts`
  - `e9268e27` (`2026-12-06 20:12:43 +0530`, `api` branch) — mounted `/docs` & `/docs.json`, added startup logs, compiled `packages/shared` artifacts
- **Verification Status:** Verified via `git show 5a34146c` and `git show e9268e27`

## Changes in `apps/api/src/server.ts`

1. Imports `swaggerUi` and `{ openApiSpec, swaggerUiOptions }` from `@/config/swagger`.
2. Serves raw OpenAPI JSON at `GET /docs.json` and Swagger UI at `/docs` (reformatted multiline in `5a34146c`).
3. Startup log prints:
   - `Server is running on port ${PORT}`
   - `Swagger UI available at http://localhost:${PORT}/docs`
   - `OpenAPI JSON available at http://localhost:${PORT}/docs.json`

## Registered API Route Inventory (16 Endpoints)

| Group | Method | Path |
| --- | --- | --- |
| Health | `GET` | `/health` |
| Users | `POST` | `/api/v1/users` |
| Users | `GET` | `/api/v1/users/:id` |
| Users | `GET` | `/api/v1/users/email/:email` |
| YouTube OAuth | `GET` | `/api/v1/auth/youtube/url` |
| YouTube OAuth | `GET` | `/api/v1/auth/google/url` |
| YouTube OAuth | `POST` | `/api/v1/auth/youtube/callback` |
| YouTube OAuth | `POST` | `/api/v1/auth/google/callback` |
| YouTube OAuth | `GET` | `/api/v1/auth/youtube/status` |
| Meta OAuth | `GET` | `/api/v1/auth/meta/url` |
| Meta OAuth | `GET` | `/api/v1/auth/facebook/url` |
| Meta OAuth | `GET` | `/api/v1/auth/instagram/url` |
| Meta OAuth | `POST` | `/api/v1/auth/meta/callback` |
| Meta OAuth | `GET` | `/api/v1/auth/meta/status` |
| Meta OAuth | `GET` | `/api/v1/auth/facebook/status` |
| Meta OAuth | `GET` | `/api/v1/auth/instagram/status` |

## `packages/shared` Artifacts Committed in `e9268e27`

Compiled `.js`, `.js.map`, `.d.ts`, and `.d.ts.map` outputs were committed alongside source files for:

- `packages/shared/src/types/{meta,user,youtube}.type.*`
- `packages/shared/src/utils/{apiError,apiResponse}.util.*`

> **Hygiene Note:** Consider keeping compiled build artifacts out of `src/` (emitting to `dist/` and adding to `.gitignore`) to avoid stale `.js`/`.d.ts` files diverging from `.ts` sources.

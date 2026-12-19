# OpenAPI 3.1.0 & Swagger UI Integration

- **Side:** Backend (`apps/api`)
- **Commit:** `e9268e275e8acef1e7fa7718fdac29df2ac34eed` (immediate baseline, `2026-12-06 20:12:43 +0530`, 13 days ago) + formatting in `5a34146c` (`2026-12-07`)
- **Branch:** `api` (`HEAD`, `origin/api`)
- **Verification Status:** Verified via `git show e9268e27` and `apps/api/docs/openapi.yaml`

## Overview

Adds interactive **Swagger UI** and a machine-readable **OpenAPI 3.1.0** specification covering all 16 implemented endpoints across `Health`, `Users`, `YouTube OAuth`, and `Meta OAuth`.

## Files Added & Modified

| File | Change | Role |
| --- | --- | --- |
| `apps/api/docs/openapi.yaml` | Added (1,191 lines) | Complete OpenAPI `3.1.0` spec with reusable `components.schemas`, realistic examples, and implemented error responses (`400`/`401`/`404`/`500`). |
| `apps/api/src/config/swagger.ts` | Added | Resolves `../../docs/openapi.yaml` via `import.meta.url`, parses YAML with `yaml`, exports `OPENAPI_SPEC_PATH`, `openApiSpec`, and `swaggerUiOptions`. |
| `apps/api/src/server.ts` | Modified | Registers `GET /docs.json` (raw OpenAPI JSON) and `app.use("/docs", swaggerUi.serve, swaggerUi.setup(...))`, and logs both URLs with `PORT` on startup. |
| `apps/api/package.json` | Modified | Adds `dependencies`: `swagger-ui-express` (`^5.0.1`), `yaml` (`^2.9.1`); `devDependencies`: `@types/swagger-ui-express` (`^4.1.8`), `@apidevtools/swagger-parser` (`^13.1.0`). |

## Live Documentation Endpoints

- **Swagger UI:** `http://localhost:${PORT}/docs` (default `http://localhost:4000/docs`)
- **Raw OpenAPI JSON:** `http://localhost:${PORT}/docs.json` (default `http://localhost:4000/docs.json`)

## Swagger UI Configuration (`swaggerUiOptions`)

- `explorer: false`
- `customSiteTitle: "Coxist AI API Documentation"`
- `persistAuthorization: true`
- `displayRequestDuration: true`
- `docExpansion: "list"`
- `filter: true`
- `tagsSorter: "alpha"`

## Spec Notes

- All endpoints are currently documented as **unauthenticated** because no JWT/session auth middleware is registered in `server.ts`.
- OAuth callback/status handlers note the fallback to `getOrCreateDefaultUser()` when `userId` is omitted.

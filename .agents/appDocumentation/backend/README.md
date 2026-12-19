# Backend Documentation

Covers the Express 5 REST API and shared package:

- **`apps/api`** — Express `^5.3.0`, TypeScript (ESM), Prisma `^7.10.1` (`@prisma/adapter-pg`), Swagger UI (`swagger-ui-express`), OpenAPI `3.1.0`
- **`packages/shared`** — Shared TypeScript types (`meta`, `user`, `youtube`) and utilities (`ApiResponse`, `ApiError`)

## Current Verified Backend Structure (`apps/api/src/`)

- **Entry & Config:** `server.ts`, `config/env.config.ts`, `config/swagger.ts`
- **Routes:** `routes/user/user.route.ts`, `routes/youtube/youtube.route.ts`, `routes/meta/meta.route.ts`
- **Controllers:** `controllers/{user,youtube,meta}/*.controller.ts`
- **Services:** `services/{user,youtube,meta}/*.service.ts`
- **Repositories:** `repositories/{user,youtube,meta}/*.repository.ts`
- **Middleware & Utils:** `middlewares/error.middleware.ts`, `utils/encryption.util.ts`
- **Database:** `prisma/client.ts`, `prisma/schema.prisma`
- **OpenAPI Spec:** `apps/api/docs/openapi.yaml`

## Dedicated Backend Feature Docs

| Document | Commits | Date | Relation to 12-Day Window |
| --- | --- | --- | --- |
| [server-and-shared-packages.md](./server-and-shared-packages.md) | `5a34146c`, `e9268e27` | `2026-12-07` / `2026-12-06` | `5a34146c` is within the last 12 days |
| [openapi-and-swagger-docs.md](./openapi-and-swagger-docs.md) | `e9268e27` | `2026-12-06` | Immediate baseline (13 days ago) |
| [dynamic-error-boundary.md](./dynamic-error-boundary.md) | `e9268e27` | `2026-12-06` | Immediate baseline (13 days ago) |

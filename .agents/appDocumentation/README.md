# Coxist AI — App Documentation & 12-Day Change Log

**Documentation Window:** `2026-12-07` to `2026-12-19` (last 12 days)  
**Verified Against:** Git history across all branches (`api`, `web`, `app`, `feat`, `main`) and current working tree (`HEAD -> api`)

## Directory Layout

```text
.agents/appDocumentation/
├── README.md                              # This index & 12-day summary
├── frontend/
│   ├── README.md                          # Frontend overview (apps/web & apps/app)
│   ├── connect-map-and-homepage.md        # ConnectMap feature & homepage update (web branch, 2026-12-18)
│   ├── agentation-dev-overlay.md          # Agentation dev overlay in root layouts (api branch, 2026-12-07)
│   └── design-skills-and-tooling.md       # UI/UX & landing page agent skills (2026-12-07 to 2026-12-08)
└── backend/
    ├── README.md                          # Backend overview (apps/api & packages/shared)
    ├── openapi-and-swagger-docs.md        # OpenAPI 3.1.0 & Swagger UI (/docs, /docs.json)
    ├── dynamic-error-boundary.md          # Global dynamic error boundary (error.middleware.ts)
    └── server-and-shared-packages.md      # server.ts updates, route map & shared package outputs
└── bugs&errors/
    ├── README.md                          # Health check across mock user, YouTube APIs, credentials, pills & sync
    ├── backend-bugs-and-errors.md         # B-01..B-12 verified backend bugs & anti-patterns
    └── frontend-bugs-and-errors.md        # F-01..F-08 verified frontend disconnects & dead code
```

## Branch State Summary

| Branch | Latest Commit | Date | Summary |
| --- | --- | --- | --- |
| `web` (`origin/web`) | `47d52090` | `2026-12-18 21:38 +0530` | Adds `ConnectMap` component suite and updates `apps/web/app/page.tsx` |
| `api` (`HEAD`, `origin/api`) | `5a34146c` | `2026-12-07 20:50 +0530` | Adds UI/UX agent skills, `Agentation` in layouts, formats `apps/api/src/server.ts` |
| `app` (`origin/app`) | `bd7897a` | `2026-11-17` | No changes in the last 12 days |
| `feat` (`origin/feat`) | `568adaa` | `2026-10-23` | No changes in the last 12 days |
| `main` (`origin/main`) | `b44c8a5` | `2026-11-11` | No changes in the last 12 days |

> **Important:** `web` and `api` have diverged commits. When `HEAD` is checked out on `api`, the `ConnectMap` files live on `origin/web` (`47d52090`) and are not yet merged into `api`.

## Verified Changes in the Last 12 Days (`2026-12-07` – `2026-12-19`)

| Date | Branch | Commit | Side | Feature / Change | Dedicated Doc |
| --- | --- | --- | --- | --- | --- |
| `2026-12-18` | `web` | `47d52090` | Frontend | `ConnectMap` component suite (`ConnectMap`, `ConnectHub`, `ConnectNodeCard`, 4 hooks, types), `@phosphor-icons/react`, `apps/web/app/page.tsx` hero/section update | [connect-map-and-homepage.md](./frontend/connect-map-and-homepage.md) |
| `2026-12-08` | `web` | `a1dfe1d4` | Frontend / Tooling | Added `landing-page-design` skill, updated `skills-lock.json` and `package-lock.json` | [design-skills-and-tooling.md](./frontend/design-skills-and-tooling.md) |
| `2026-12-07` | `web` | `95bc9000` | Frontend / Tooling | Added `emil-design-eng`, `frontend-design`, and `ui-sdk` skills | [design-skills-and-tooling.md](./frontend/design-skills-and-tooling.md) |
| `2026-12-07` | `api` | `5a34146c` | Both (Full-stack) | Added `agentation` (`^3.1.2`) dev overlay to `apps/web` & `apps/app` root layouts; formatted Swagger middleware registration in `apps/api/src/server.ts`; added skills & `skills-lock.json` | [agentation-dev-overlay.md](./frontend/agentation-dev-overlay.md), [server-and-shared-packages.md](./backend/server-and-shared-packages.md), [design-skills-and-tooling.md](./frontend/design-skills-and-tooling.md) |

## Immediate Baseline Just Outside the 12-Day Window (`2026-12-06`)

Commit `e9268e27` (`2026-12-06 20:12:43 +0530`, **13 days ago**, on `api`) introduced the backend OpenAPI 3.1.0 documentation, Swagger UI server routes (`/docs`, `/docs.json`), the refactored dynamic error boundary (`error.middleware.ts`), and compiled `packages/shared` artifacts. Because it underpins `5a34146c` and the active `api` server code, it is documented in `backend/` with its exact date noted:

- [openapi-and-swagger-docs.md](./backend/openapi-and-swagger-docs.md)
- [dynamic-error-boundary.md](./backend/dynamic-error-boundary.md)
- [server-and-shared-packages.md](./backend/server-and-shared-packages.md)

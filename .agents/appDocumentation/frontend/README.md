# Frontend Documentation

Covers both Next.js frontend applications in the monorepo:

- **`apps/web`** — Marketing & landing site (port `3000`)
- **`apps/app`** — Authenticated creator dashboard & credentials flow (`(routes)/credentials`, `(routes)/youtube/*`)

## Current Verified Application Structure (on disk)

### `apps/app/src/`
- **App routes:** `page.tsx`, `layout.tsx`, `(routes)/credentials/page.tsx`, `(routes)/youtube/{page,layout,overview,audience,content,goals,trends}/page.tsx`
- **API route:** `app/api/v1/credentials/callback/route.ts`
- **Features:**
  - `features/credentials/components/{CredentialsView,PlatformCredentialCard}.tsx`
  - `features/youtubeDashboard/components/{AudienceTab,ContentTab,DashboardSidebar,DashboardSkeleton,GoalsTab,KpiCard,OverviewTab,TrendsTab,UnavailableMetricNotice,YoutubeDashboard,YoutubeDashboardView}.tsx`
- **Hooks & Utils:** `hooks/credentials/useCredentials.hook.ts`, `hooks/youtube/useYoutubeDashboard.hook.ts`, `utils/youtube/youtubeFormat.util.ts`
- **Types & Data:** `types/credentials/credentials.type.ts`, `types/youtube/youtubeDashboard.type.ts`, `data/youtube/youtubeAnalytics.data.ts`

### `apps/web/app/`
- `layout.tsx`, `page.tsx`, `globals.css`, `page.module.css`, `favicon.ico`, `fonts/{GeistVF,GeistMonoVF}.woff`
- **Note:** Feature updates from commit `47d52090` (`ConnectMap`) and the `landing-page-design` skill (`a1dfe1d4`) are committed on the `web` branch (`origin/web`), not currently merged into `api`.

## Dedicated Frontend Feature Docs

| Document | Commits | Branch | Date |
| --- | --- | --- | --- |
| [connect-map-and-homepage.md](./connect-map-and-homepage.md) | `47d52090` | `web` | `2026-12-18` |
| [agentation-dev-overlay.md](./agentation-dev-overlay.md) | `5a34146c` | `api` | `2026-12-07` |
| [design-skills-and-tooling.md](./design-skills-and-tooling.md) | `5a34146c`, `95bc9000`, `a1dfe1d4` | `api`, `web` | `2026-12-07` – `2026-12-08` |

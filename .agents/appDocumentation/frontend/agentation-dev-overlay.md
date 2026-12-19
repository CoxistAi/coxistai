# Agentation Development Overlay

- **Side:** Frontend (`apps/web` and `apps/app`) + Root dependency
- **Commit:** `5a34146c8b96c4f94d719a3c764cd14b54505abd`
- **Branch:** `api` (`HEAD`, `origin/api`)
- **Date:** `2026-12-07 20:50:10 +0530`
- **Verification Status:** Verified via `git show 5a34146c`

## Overview

Adds the `agentation` (`^3.1.2`) visual feedback overlay strictly in development mode (`process.env.NODE_ENV === "development"`) to both Next.js root layouts so UI components can be annotated directly in the browser during development.

## Files Modified

| File | Change |
| --- | --- |
| `package.json` | Added `"agentation": "^3.1.2"` to root `devDependencies`. |
| `package-lock.json` | Updated lockfile for `agentation`. |
| `apps/app/src/app/layout.tsx` | Imported `{ Agentation } from "agentation"` and rendered `{process.env.NODE_ENV === "development" && <Agentation />}` inside `<body>` before `<NuqsAdapter>`. |
| `apps/web/app/layout.tsx` | Imported `{ Agentation } from "agentation"` and rendered `{process.env.NODE_ENV === "development" && <Agentation />}` inside `<body>` before `{children}`. |

## Notes

- Because rendering is gated on `process.env.NODE_ENV === "development"`, `<Agentation />` does not mount in production builds.
- On the `web` branch (`47d52090`), `apps/web/app/page.tsx` also renders `<Agentation />` directly inside `HomePage()` in development mode; when merging `web` and `api`, keep it only in `layout.tsx` to avoid rendering two overlays on `/`.

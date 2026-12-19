# ConnectMap Component & Homepage Update

- **Side:** Frontend (`apps/web`)
- **Commit:** `47d52090e53f13a06f22dd208acb7555f7f1b6ba`
- **Branch:** `web` (`origin/web`)
- **Date:** `2026-12-18 21:38:11 +0530`
- **Verification Status:** Verified via `git show 47d52090` (11 files changed, `+429 / -16` lines)

## Overview

Replaces the previous `CoxistComparison` section on the `apps/web` landing page with a dark, animated **ConnectMap** hub-and-spoke diagram showing YouTube, Instagram, and Facebook connected to the central CoxistAi hub.

## Files Added & Modified

| File | Change | Role |
| --- | --- | --- |
| `apps/web/components/ClonedComponent/ConnectMap/ConnectMap.tsx` | Added | Main container combining `PixelGrid` (`theme="dark"`, `cellSize={28}`), ambient radial glow, SVG Bézier connector wires, `ConnectHub`, and 3 `ConnectNodeCard` items (`YouTube`, `Instagram`, `Facebook`). |
| `apps/web/components/ClonedComponent/ConnectMap/ConnectHub.tsx` | Added | Central `104×104` glassmorphic hub displaying `/svglogo.svg` with layered silver grain, static conic/radial edge light, and a rotating beam highlight driven by `useBeamSpin`. |
| `apps/web/components/ClonedComponent/ConnectMap/ConnectNodeCard.tsx` | Added | Renders each platform card using `@phosphor-icons/react` (`YoutubeLogo`, `InstagramLogo`, `FacebookLogo`), brand-tinted icon tile, active elevation highlight, and animated `"Connected"` status badge. |
| `apps/web/components/ClonedComponent/ConnectMap/hooks/useActiveNode.hook.ts` | Added | Cycles highlighted node index every `1650ms` when visible; respects `prefers-reduced-motion: reduce`. |
| `apps/web/components/ClonedComponent/ConnectMap/hooks/useBeamSpin.hook.ts` | Added | Uses Web Animations API (`element.animate`) to rotate the hub beam `360deg` in `59` discrete steps over `1960ms`; respects reduced motion. |
| `apps/web/components/ClonedComponent/ConnectMap/hooks/useInView.hook.ts` | Added | One-shot `IntersectionObserver` reveal hook (default `threshold = 0.2`); falls back to `true` if `IntersectionObserver` is unavailable. |
| `apps/web/components/ClonedComponent/ConnectMap/hooks/useWirePulse.hook.ts` | Added | Replays WAAPI `strokeDashoffset` pulses (`64px` max dash, `620ms` duration, `2600ms` cycle, `180ms` stagger, `cubic-bezier(0.45, 0, 0.25, 1)`) along each `path[data-pulse]` connector; cancels cleanly on unmount and respects reduced motion. |
| `apps/web/components/ClonedComponent/ConnectMap/types/connectMap.type.ts` | Added | Exports `ConnectNodeId` (`'youtube' | 'instagram' | 'facebook'`) and `ConnectNodeData`. |
| `apps/web/app/page.tsx` | Modified | Swaps `CoxistComparison` import/render for `ConnectMap`; tweaks hero `<h1>` copy layout (`All your creator metrics / in one view.`, comments out `AI goals that make sense.`), adjusts body copy from `text-[18px]` to `text-[16px]`, and updates `CTA_CLASS` padding from `px-[16px]` to `px-[14px]`. |
| `apps/web/package.json` | Modified | Adds `"@phosphor-icons/react": "^2.1.10"`. |
| `package-lock.json` | Modified | Locks `@phosphor-icons/react` dependency tree. |

## Technical Notes & Follow-ups

- **Accessibility & Motion:** All 3 animated hooks (`useActiveNode`, `useBeamSpin`, `useWirePulse`) check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and `ConnectMap` includes `motion-reduce:` Tailwind fallbacks.
- **Branch Sync Note:** `47d52090` is on `web` (`origin/web`), while `api` (`HEAD`) does not yet have this commit. Merge `web` into the integration branch before deploying or testing both together.
- **Minor Cleanup Opportunity:** In `apps/web/app/page.tsx`, the commented line `{/* <span >AI goals that make sense.</span> */}` can be removed once final hero copy is confirmed.

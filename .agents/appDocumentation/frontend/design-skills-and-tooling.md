# Design Skills & Tooling Updates

- **Side:** Frontend / AI Agent Tooling (`.agents/skills/`, `skills-lock.json`)
- **Commits:**
  - `5a34146c` (`2026-12-07 20:50:10 +0530`, `api` branch)
  - `95bc9000` (`2026-12-07 21:42:18 +0530`, `web` branch)
  - `a1dfe1d4` (`2026-12-08 00:09:29 +0530`, `web` branch)
- **Verification Status:** Verified via `git log --all --since="2026-12-01" --stat` and `git show`

## Skills Added

| Skill | Source | Added On Branch(es) | Files | Purpose |
| --- | --- | --- | --- | --- |
| `emil-design-eng` | `emilkowalski/skills` | `api` (`5a34146c`), `web` (`95bc9000`) | `.agents/skills/emil-design-eng/SKILL.md` (684 lines) | Interaction polish, animation timing/easing rules, press states, and Before/After UI review table format. |
| `frontend-design` | `anthropics/skills` | `api` (`5a34146c`), `web` (`95bc9000`) | `.agents/skills/frontend-design/{SKILL.md,LICENSE.txt}` | Intentional typography, palette, layout direction, and avoiding generic templated UI defaults. |
| `ui-sdk` | `vercel-labs/ui` | `api` (`5a34146c`), `web` (`95bc9000`) | `.agents/skills/ui-sdk/SKILL.md` + 8 reference guides under `references/` | Accessible headless UI behavior patterns (keyboard nav, focus, ARIA, testing, agent-ready controls). |
| `landing-page-design` | `elayadesign/ai-design-skills` | `web` (`a1dfe1d4` only) | `.agents/skills/landing-page-design/SKILL.md` (479 lines) | Conversion strategy, strict type/spacing/radius/motion system, hero rules, and scroll-driven tagline reveal requirements. |

## Lockfile Note

- `skills-lock.json` on `api` tracks `emil-design-eng`, `frontend-design`, and `ui-sdk`.
- `skills-lock.json` on `web` tracks `landing-page-design` and `stageshow`.
- When reconciling `api` and `web`, merge both sets of entries into `skills-lock.json` so all installed skills stay tracked.

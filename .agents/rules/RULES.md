---
name: runtime-resilience-protocol
description: Core agent rulebook for zero-runtime-bug code delivery across Frontend (Next.js/React) and Backend (Node.js/Express/Prisma). Enforces pre-execution failure-mode analysis and defensive code structure.
---

# Agent Runtime Resilience Protocol

<rule_trigger>
The AI agent MUST read and apply this rulebook whenever writing, modifying, or refactoring code across the monorepo (both `apps/app` and `apps/api`). 

Before concluding any implementation turn, the agent MUST execute the 4-phase Runtime Pre-Mortem Checklist defined below.
</rule_trigger>

---

## The Core Philosophy: "Defensive by Construction"

Runtime bugs occur when code relies on assumptions that hold in TypeScript compile-time or sunny-day scenarios but break under real-world runtime conditions:
- Network jitter, partial payloads, unexpected external API schemas.
- Server vs Client hydration gaps and React rendering lifecycles.
- Asynchronous race conditions, unhandled rejections, and null dereferencing.

Every piece of code produced by the agent must be structured so that **even if inputs are corrupt, network fails, or state transitions are out of order, the application degrades gracefully rather than crashing the process or rendering a blank screen.**

---

## The 4-Phase Runtime Pre-Mortem Checklist

Before marking any task complete, the agent must mentally run the proposed code through these 4 stress tests:

```mermaid
flowchart TD
    A["Phase 1: Input & Boundary Stress Test"] --> B["Phase 2: Async & Failure Isolation Test"]
    B --> C["Phase 3: Lifecycle & State Integrity Test"]
    C --> D["Phase 4: Build & Execution Smoke Check"]
```

### Phase 1: Input & Boundary Stress Test
- What happens if this function/component receives `undefined`, `null`, `[]`, `""`, or `{}`?
- Are all nested property accesses guarded with optional chaining (`?.`) and nullish coalescing (`?? default`)?
- Does any dictionary/record lookup assume the key always exists?

### Phase 2: Async & Failure Isolation Test
- What if this `fetch()` returns a `500`, a `404`, HTML instead of JSON, or times out?
- Is every external network or database call wrapped in defensive error handling?
- Does any rejected Promise escape into the global Node process or trigger an unhandled rejection?

### Phase 3: Lifecycle & State Integrity Test
- For **Frontend**: Does this hook or component run during SSR? Does it access `window`/`localStorage`? Is dynamic URL query reading wrapped in `<Suspense>`?
- For **Backend**: Does this database transaction handle unique constraint violations without leaking connections? Are all route handlers wrapped in `asyncHandler`?

### Phase 4: Build & Execution Smoke Check
- Run TypeScript compiler (`tsc --noEmit`) to verify strict compiler adherence (`exactOptionalPropertyTypes`, no implicit `any`).
- Verify that module resolution paths use `@/` aliases with no missing extensions or circular dependency loops.

---

## Directory Reference Matrix

| Sub-Rule File | Domain Scope | Primary Targets |
| :--- | :--- | :--- |
| **[`frontend_runtime_safety.md`](./frontend_runtime_safety.md)** | `apps/app` | Next.js 16, React 19, `nuqs`, Suspense, SSR/Hydration, Zustand, Tailwind |
| **[`backend_runtime_safety.md`](./backend_runtime_safety.md)** | `apps/api` | Express, Prisma ORM, Meta/Google OAuth, AES-256 Encryption, Node ESM |
| **[`anti_patterns_and_failure_modes.md`](./anti_patterns_and_failure_modes.md)** | Monorepo Shared | Dangerous code patterns vs. Resilient replacement patterns |

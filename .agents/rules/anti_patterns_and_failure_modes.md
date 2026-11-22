---
name: anti-patterns-and-failure-modes
description: Comparative reference catalog mapping common dangerous coding anti-patterns to their runtime bug triggers and the resilient replacement structures.
---

# Runtime Anti-Patterns & Resilient Code Structures

This reference catalog documents the most frequent runtime bug triggers across our stack and provides the mandatory replacement patterns.

---

## Anti-Pattern 1: Unprotected Dynamic URL State in Next.js

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| Calling `useSearchParams()` or `useQueryState()` directly inside a page component without a Suspense boundary. | **`CLIENT_HOOK_DYNAMIC` error**: Next.js bails out of static generation during build or throws hydration mismatch at runtime. | Wrap the dynamic consumer inside `<Suspense fallback={<Skeleton />}>` at the page boundary. |

---

## Anti-Pattern 2: Parameter Properties in Shared TypeScript Classes

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| Writing `constructor(public statusCode: number, public data: T) {}` in classes shared across packages. | **`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`**: Fails in Node.js type-stripping runtimes that do not compile TS-specific class syntax. | Declare explicit class fields: `public statusCode: number;` and assign in constructor: `this.statusCode = statusCode;`. |

---

## Anti-Pattern 3: Unhandled Async Route Rejection

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| `router.post("/path", async (req, res) => { throw new Error(); });` | **Hanging request / Unhandled Promise Rejection**: The HTTP connection remains open until timeout, exhausting server sockets. | Wrap all router controller callbacks in `asyncHandler(fn)` to funnel errors into `errorHandler`. |

---

## Anti-Pattern 4: Blind `.json()` Parsing on External APIs

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| `const data = await (await fetch(url)).json();` | **`SyntaxError: Unexpected token < in JSON`**: When an external API (Meta, Google) returns an HTML 502/503 error page. | Verify `res.ok`, catch JSON parsing with `.catch(() => ({}))`, and throw structured `ApiError` with status code. |

---

## Anti-Pattern 5: Direct Window / Browser Object Ingestion

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| Initializing state or variables directly from `window.location` or `localStorage`. | **`ReferenceError: window is not defined`**: Crashes server-side rendering (SSR) during pre-render pass. | Guard with `typeof window !== "undefined"` or evaluate inside `useEffect` / client event handlers. |

---

## Anti-Pattern 6: Sequential Read-Then-Create Database Operations

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| `const item = await db.find(); if (!item) await db.create();` | **`P2002 Unique constraint failed`**: Concurrent duplicate requests execute the `find` simultaneously, then both attempt `create`. | Use Prisma atomic `upsert({ where, update, create })` inside a transaction. |

---

## Anti-Pattern 7: Relative Import Sprawl & Extension Inconsistency

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| Mixing `../../services/foo.js`, `../foo.ts`, and relative directory traversals. | **`ERR_MODULE_NOT_FOUND`**: Breaks when files are relocated or when bundlers/runners resolve extensions differently. | Mandate `@/` path aliases defined in `tsconfig.json` without hardcoded `.js` or `.ts` extensions. |

---

## Anti-Pattern 8: Unprotected State Mutations During Async Operations

| Dangerous Anti-Pattern | Runtime Failure Trigger | Resilient Replacement Structure |
| :--- | :--- | :--- |
| Triggering async connect/disconnect flows without button disable / pending locks. | **Duplicate OAuth sessions / Concurrent write conflicts**: Double-clicking fires multiple OAuth requests with conflicting state. | Implement optimistic `isUpdating` or `isPending` state locks released strictly in `finally` blocks. |

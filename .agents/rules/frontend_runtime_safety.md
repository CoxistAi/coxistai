---
name: frontend-runtime-safety
description: Specific runtime bug-prevention rules for Next.js 16, React 19, nuqs, Zustand, and client-side component architectures.
---

# Frontend Runtime Safety Rules (`apps/app`)

<critical_guardrails>
Any frontend code written by the agent must strictly adhere to the following 6 structural rules to eliminate runtime crashes and hydration bailouts.
</critical_guardrails>

---

## Rule 1: Dynamic Query State & Suspense Boundaries

### ⚠️ The Bug:
Using `useSearchParams()`, `useQueryState()` (`nuqs`), or any client hook reading dynamic URL parameters in a page without a `<Suspense>` boundary causes Next.js to throw `CLIENT_HOOK_DYNAMIC` and triggers client-side de-opt at runtime.

### ✅ The Resilient Structure:
1. Always isolate the component reading search/query state into a distinct child component.
2. Wrap the child component inside `<Suspense fallback={<SkeletonLoader />}>` at the parent page or route layout level.
3. In layout or sidebar components, prefer `usePathname()` over `useSearchParams()` for active route highlighting.

```tsx
// ❌ WRONG: Calling query hooks directly at page root without boundary
export default function OverviewPage() {
  const [range] = useQueryState("range", parseAsInteger.withDefault(28));
  return <DashboardView range={range} />;
}

// ✅ RESILIENT: Wrapped in Suspense boundary
export default function OverviewPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <OverviewContent />
    </Suspense>
  );
}

function OverviewContent() {
  const [range] = useQueryState("range", parseAsInteger.withDefault(28));
  return <DashboardView range={range} />;
}
```

---

## Rule 2: Safe SSR & Hydration Protection

### ⚠️ The Bug:
Accessing browser-only globals (`window`, `localStorage`, `document`, `navigator`) during server-side pre-rendering triggers `ReferenceError: window is not defined` or causes React Hydration Mismatch errors.

### ✅ The Resilient Structure:
1. Guard browser APIs with `typeof window !== "undefined"`.
2. For state derived from browser storage, initialize with a safe default and update in `useEffect` or use a dedicated hydration-aware hook/store.

```tsx
// ❌ WRONG: Accessing window at module evaluation or initial render
const redirectUri = `${window.location.origin}/callback`;

// ✅ RESILIENT: Guarded access or hook-level evaluation
const getRedirectUri = () => {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}/callback`;
};
```

---

## Rule 3: Defensive Data Traversals & Array Rendering

### ⚠️ The Bug:
Calling `.map()`, `.filter()`, or `.reduce()` on an undefined or null state (e.g. while data is loading or when an API returns `{}` instead of `{ items: [] }`) causes `TypeError: Cannot read properties of undefined (reading 'map')`.

### ✅ The Resilient Structure:
1. Always provide default empty array fallbacks: `(data?.items ?? []).map(...)`.
2. Use optional chaining for all nested properties: `channel?.snippet?.thumbnails?.medium?.url`.
3. Provide stable keys (never raw array index if items can be re-ordered or filtered).

```tsx
// ❌ WRONG
{metrics.history.map(item => <ChartRow key={item.id} data={item} />)}

// ✅ RESILIENT
{(metrics?.history ?? []).map(item => (
  <ChartRow key={item.id ?? item.date} data={item} />
))}
```

---

## Rule 4: Safe Asynchronous State & Race Condition Guards

### ⚠️ The Bug:
Triggering async operations (API requests, OAuth redirects) without updating `isUpdating` or `isPending` state allows users to double-click, triggering concurrent mutation requests, duplicate OAuth flows, and conflicting state updates.

### ✅ The Resilient Structure:
1. Guard async handlers with an immediate loading lock: `if (isUpdating[id]) return;`.
2. Always release locks inside a `finally` block to ensure UI is never permanently frozen if an error occurs.
3. Catch all network errors and map them to visible UI error messages rather than unhandled rejections.

```tsx
// ✅ RESILIENT ASYNC PATTERN
const handleAction = useCallback(async (id: string) => {
  if (isPending[id]) return;
  setIsPending(prev => ({ ...prev, [id]: true }));
  try {
    const res = await fetch(`/api/action/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message ?? "Action failed");
    applyUpdate(data);
  } catch (err) {
    setError(err instanceof Error ? err.message : "Unexpected error");
  } finally {
    setIsPending(prev => ({ ...prev, [id]: false }));
  }
}, [isPending]);
```

---

## Rule 5: Controlled Form Inputs & Validation Immunity

### ⚠️ The Bug:
Passing `undefined` as a form value causes React warning `A component is changing an uncontrolled input to be controlled`. Submitting raw strings without trimming or duplicate checks corrupts state.

### ✅ The Resilient Structure:
1. Always ensure input values fall back to an empty string: `value={inputVal ?? ""}`.
2. Validate inputs defensively before altering state arrays (e.g. Identity Pills deduplication, max length, sanitization).

---

## Rule 6: Error Boundaries & Fallback States

### ⚠️ The Bug:
An unexpected runtime error in one isolated widget (e.g. an SVG chart rendering issue) crashes the entire page into a blank white screen.

### ✅ The Resilient Structure:
- Wrap isolated analytical sections, charts, and third-party widgets in React Error Boundaries with graceful degradation messages.

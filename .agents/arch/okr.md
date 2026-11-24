# CoxistAI: Strategic OKR Engine Architecture & AI Integration

This document defines the comprehensive architecture, end-to-end operational workflow, AI tool orchestration, and data contracts for the **Strategic OKR (Objectives and Key Results) Engine** in CoxistAI.

---

## 1. Executive Overview

The CoxistAI OKR Engine bridges the gap between passive cross-platform analytics and decisive creator action. Instead of presenting raw graphs or applying hardcoded, static threshold rules (e.g. arbitrary `ctr <= 4%`), CoxistAI uses an intelligent, dynamic tool execution architecture:

1. **Parallel Multi-Platform Data Collection**: The orchestrator fetches real analytical snapshot data from **all** connected creator channels (**YouTube**, **Instagram**, **Facebook**) **simultaneously via `Promise.all`** — not sequentially.
2. **AI Dynamic Reasoning & Underperformance Detection**: The AI receives the complete cross-platform dataset at once, analyzes the actual trends, historical baselines, and configured **Identity Pills** across platforms. The AI determines what is underperforming dynamically and generates an **unlimited array** of OKR suggestions — the count is driven entirely by how many metrics are in bad shape.
3. **Dual Visual Badging (Platform Tag + Status Tag)**: Every generated OKR is tagged with an immediate **Platform Tag** (e.g. `[YouTube]`, `[Instagram]`, `[Facebook]`) alongside its **Status Badge** (`SUGGESTED`, `ACCEPTED`, `DISMISSED`) so creators instantly recognize at a glance which specific platform requires attention.

```mermaid
flowchart TD
    Client["GET /api/v1/okrs/generate"] --> Controller["OkrController"]
    Controller --> Orchestrator["OkrOrchestratorService"]

    subgraph Parallel Multi-Platform Collection via Promise.all
        Orchestrator --> ParallelFetch["Promise.all"]
        ParallelFetch --> ToolYT["YouTube Analytics"]
        ParallelFetch --> ToolFB["Facebook Analytics"]
        ParallelFetch --> ToolIG["Instagram Analytics"]
    end

    ToolYT --> Aggregator["Cross-Platform Snapshot Collector"]
    ToolFB --> Aggregator
    ToolIG --> Aggregator

    Aggregator --> LLM["AI Model (Strategist Engine)"]
    LLM --> Decision["AI Analyzes ALL Numbers, Identifies Every Underperforming Metric"]
    Decision --> OkrArray["Unlimited Array of OKR Objects"]
    OkrArray --> Persist["Persist OKRs with Platform Tag & Status SUGGESTED"]
    Persist --> Client
```

---

## 2. Core Architectural Principles

1. **Zero Hardcoded Metric Rules**: **No metrics are hardcoded** (e.g. no arbitrary `ctr <= 4.0%` or `reach <= -20%`). What is considered "low" depends entirely on the creator's channel size, past performance, format, and platform context. The tool retrieves actual performance numbers from each platform one by one, and the AI evaluates relative trend shifts dynamically.
2. **Parallel Platform Extraction via `Promise.all`**: Instead of sequential one-by-one extraction, the orchestrator queries each connected platform individually but executes all fetches **simultaneously**. This ensures clean data contracts, isolated failure boundaries, and comprehensive cross-platform context — while being significantly faster than sequential execution.
3. **Unlimited OKR Generation**: The AI generates as many OKRs as the data warrants. If analytics across multiple platforms are in bad shape, the LLM will produce many OKRs covering each problem area. There is **no artificial cap** on OKR count.
3. **Dual-Badge Visibility**: Every OKR card surfaces a prominent **Platform Tag** alongside its **Status Badge** so the creator immediately sees which distribution channel needs attention without searching through tabs.
4. **Data Sufficiency Threshold**: OKR generation requires at least **14 to 28 days of synchronized snapshot data**. Accounts with insufficient history receive a structured `NEED_MORE_DATA` state rather than speculative recommendations.
5. **Creator Sovereignty**: The AI proposes; the creator decides. Every suggested OKR defaults to `SUGGESTED` and only transitions to `ACCEPTED` or `DISMISSED` when the creator interacts with the readable status badges.

---

## 3. End-to-End Operational Workflow

### Phase 1: Frontend Request & Dual Badging System
Creators navigate to the OKR / Goal setting view on the dashboard or trigger manual regeneration via `GET /api/v1/okrs/generate`.

> [!IMPORTANT]
> **Strict Backend/Frontend Boundary**: The Backend API **never** sends colors, CSS hex codes, or visual indicator strings. The API strictly returns raw domain data: `platform` (`"YOUTUBE" | "INSTAGRAM" | "FACEBOOK"`), `status` (`"SUGGESTED" | "ACCEPTED" | "DISMISSED"`), `leverage` (`"HIGH" | "MEDIUM" | "LOW"`), and OKR contents. The frontend UI is solely responsible for rendering the appropriate badge colors and styling based on these enum values.

#### 1. Platform Attention Tags (Immediate Channel Identification)
Every OKR card features a prominent **Platform Tag** so creators instantly see which specific channel needs attention:

| Platform Tag (`platform`) | Frontend Rendered Label | Client-Side Visual Theme | Attention Context |
| :--- | :--- | :--- | :--- |
| `YOUTUBE` | **YouTube** | Crimson / Red (`#FF0000`) | Channel packaging, hook velocity, CTR, watch duration |
| `INSTAGRAM` | **Instagram** | Rose / Magenta Gradient (`#E1306C`) | Reels distribution, 3s retention, account reach |
| `FACEBOOK` | **Facebook** | Royal Blue (`#1877F2`) | Page engagement, post interactions, audience retention |

#### 2. Readable OKR Status Badges (Lifecycle Tracking)
Alongside the Platform Tag, each OKR displays its lifecycle status:

| Status (`status`) | Frontend Rendered Label | Client-Side Visual Theme | Meaning |
| :--- | :--- | :--- | :--- |
| `SUGGESTED` | **AI Suggested** | Amber / Yellow Pill | Newly generated by the AI, pending creator evaluation. |
| `ACCEPTED` | **Active Goal** / **Working On** | Emerald / Green Pill | Creator approved the goal; active for the current 30-day period. |
| `DISMISSED` | **Dismissed** / **Archived** | Muted Slate Pill | Creator rejected or shelved the recommendation. |

#### 3. Strategic Leverage Tiers (`leverage`)
* `HIGH`: Critical turnaround priority identified by the AI.
* `MEDIUM`: Moderate acceleration opportunity.
* `LOW`: Baseline cadence & hygiene optimization.

---

### Phase 2: Platform Analytics Ingestion & Redis Cache Verification

When `GET /api/v1/okrs/generate` is received, the backend executes verification with a Redis cache-aside layer to ensure sub-2ms retrieval for frequently accessed metrics:

1. **Active Integration Verification**:
   - Queries `prisma.integration` for `userId`.
   - Confirms which platforms are connected (`YOUTUBE`, `INSTAGRAM`, `FACEBOOK`) and in `ACTIVE` status.
2. **Redis Cache-Aside Ingestion (`coxist:analytics:<userId>:<platform>:<windowDays>`)**:
   - Checks Redis first. If cached snapshots exist, returns immediately without touching PostgreSQL.
   - On cache miss, queries `AnalyticsSnapshot` and `ContentSnapshot` tables for the trailing 28 to 90 days.
   - Populates Redis with a **1-hour TTL (3600s)**.
   - Verifies snapshot recency (`lastSyncedAt` within 24 hours). If data is stale, flags `staleDataWarning: true`.
3. **Threshold Check**:
   - If snapshot count < 14 days:
     ```json
     {
       "status": "NEED_MORE_DATA",
       "daysAvailable": 6,
       "daysRequired": 14,
       "message": "We need at least 14 days of synchronized data to identify meaningful trends."
     }
     ```

---

### Phase 3: Parallel Multi-Platform Data Collection via `Promise.all` (Zero Hardcoded Rules)

Instead of applying static, hardcoded threshold rules in code (e.g. arbitrary `ctr < 4.0%`), the orchestrator fetches analytics from **all connected platforms simultaneously** using `Promise.all`:

```typescript
// All platforms fetched in parallel — not sequentially
const platformFetchPromises = context.connectedPlatforms.map((platform) =>
  McpExecutionPipeline.execute(
    "coxist_collect_platform_analytics",
    { platform, windowDays: 14, comparisonDays: 30 },
    userId,
    context
  )
);
const platformResults = await Promise.all(platformFetchPromises);
```

Each platform tool extracts its specific metrics (Redis cache-aside per platform):

1. **YouTube Analytics** (fetched in parallel):
   - Impressions, CTR, Views, Average View Duration, Subscriber Growth, Top Content retention curves.
   - Injects YouTube-specific **Identity Pills** (e.g., `#in-depth-tutorials`).
2. **Facebook Analytics** (fetched in parallel):
   - Page Reach, Post Engagements, Video Views, Follower Net Change.
   - Injects Facebook-specific **Identity Pills** (e.g., `#community-discussions`).
3. **Instagram Analytics** (fetched in parallel):
   - Accounts Reached, Impressions, Reel 3-Second Retention, Saves, Shares, Engagement Rate.
   - Injects Instagram-specific **Identity Pills** (e.g., `#quick-lifestyle-reels`).

All platforms return a **common, normalized response structure** with an **explicit `platform` flag**:

```json
{
  "creatorContext": { "userId": "usr_123" },
  "platforms": [
    {
      "platform": "YOUTUBE",
      "pills": ["storytelling", "cinematic-cooking"],
      "trailing14Days": { "avgViews": 14200, "avgCtr": 3.4, "avgDurationSec": 210 },
      "prior30DaysBaseline": { "avgViews": 18500, "avgCtr": 5.1, "avgDurationSec": 245 }
    },
    {
      "platform": "FACEBOOK",
      "pills": ["community-discussions"],
      "trailing14Days": { "pageReach": 42000, "postEngagements": 1800, "videoViews": 8500 },
      "prior30DaysBaseline": { "pageReach": 61000, "postEngagements": 2900, "videoViews": 12000 }
    },
    {
      "platform": "INSTAGRAM",
      "pills": ["quick-recipes", "behind-the-scenes"],
      "trailing14Days": { "reach": 85000, "reelRetention3s": 31.2, "engagementRate": 2.1 },
      "prior30DaysBaseline": { "reach": 120000, "reelRetention3s": 42.0, "engagementRate": 3.4 }
    }
  ]
}
```

> [!TIP]
> **Zero External API Overhead when Tabs Pre-Warm Redis**: Because creators typically click into their platform analytics tabs (YouTube, Facebook, or Instagram) first, that data is **already cached in Redis**. When OKR generation runs, `Promise.all` reads all connected platforms directly from Redis (sub-2ms), completely bypassing external API rate limits and database strain, then feeds the cached data directly into the LLM.

---

### Phase 4: Dynamic AI Analysis & Unlimited OKR Synthesis

Once all platform data is returned from `Promise.all`, the **complete cross-platform dataset** is passed to the AI Model (Strategist Engine) in a single call.

1. **Cross-Platform Trend Analysis**:
   - The AI receives ALL platform analytics at once — it has the full picture.
   - Inspects every metric dynamically without arbitrary static formulas.
   - Determines which metrics are genuinely lagging or underperforming relative to the creator's individual channel history and niche Identity Pills.
2. **Unlimited Platform-Tagged OKR Generation**:
   - The AI generates as many OKRs as the data warrants — **no artificial cap** (no "max 3").
   - If YouTube CTR is declining, Instagram reach is dropping, AND Facebook engagement is low, the LLM will create separate OKRs for each problem area.
   - **Crucial Requirement**: Every OKR is explicitly tagged with its target `platform` (`YOUTUBE`, `INSTAGRAM`, or `FACEBOOK`) so the frontend immediately renders the corresponding **Platform Tag** badge.
   - Proposes realistic quantitative targets derived from the creator's actual baselines.

#### System Prompt Blueprint:
```text
You are CoxistAI's Senior Creator Growth Strategist.
You have been provided with real analytical performance data collected sequentially from all of the creator's connected platforms.

Instructions:
1. Examine the performance across all connected platforms. Identify which platforms and metrics are underperforming or showing declining momentum relative to their past baseline.
2. Calibrate all insights to the creator's platform-specific Identity Pills.
3. Formulate as many high-impact OKRs as the data warrants. If many metrics across multiple platforms are underperforming, generate many OKRs. If only one metric is slightly off, generate fewer.
4. IMPORTANT: For every OKR, explicitly assign the `platform` field ("YOUTUBE", "INSTAGRAM", or "FACEBOOK") so the creator immediately sees which platform requires attention.
5. Every Objective must be qualitative and actionable. Every Key Result must have a baseline, target, and unit derived from real data.
```

---

### Phase 5: Strict Code-Level Target Clamping & Persistence

When the AI returns proposed OKRs:
1. **Schema Validation**: Verified via Zod against `OkrProposalSchema`.
2. **Boundary Clamping**:
   ```ts
   for (const kr of okr.keyResults) {
     if (kr.targetValue > kr.allowedMax) {
       kr.targetValue = kr.allowedMax;
     }
     if (kr.targetValue < kr.allowedMin) {
       kr.targetValue = kr.allowedMin;
     }
   }
   ```
3. **Database Upsert**:
   - Persisted into `prisma.okr` with status `SUGGESTED`.
   - Any previously `SUGGESTED` OKRs for that platform are superseded or archived.

---

## 4. API Endpoints Specification

### 1. Generate OKRs on Demand
* **Route**: `GET /api/v1/okrs/generate`
* **Headers**: `Authorization: Bearer <token>`
* **Query Params** (optional):
  ```
  ?platform=YOUTUBE&forceFresh=false
  ```
* **Response (200 OK)**:
  ```json
  {
    "success": true,
    "statusCode": 200,
    "message": "OKRs generated successfully",
    "data": [
      {
        "id": "okr_clx89123000",
        "platform": "YOUTUBE",
        "status": "SUGGESTED",
        "leverage": "HIGH",
        "objective": "Rebuild Packaging & Hook Velocity to Recover Declining CTR",
        "periodStart": "2026-12-01T00:00:00.000Z",
        "periodEnd": "2026-12-31T23:59:59.000Z",
        "identityPills": ["storytelling", "cinematic-cooking"],
        "keyResults": [
          {
            "id": "kr_1",
            "metric": "clickThroughRate",
            "title": "Increase YouTube impression CTR",
            "baseline": 3.8,
            "target": 5.0,
            "unit": "%",
            "current": 3.8
          },
          {
            "id": "kr_2",
            "metric": "averageViewDuration",
            "title": "Extend average watch duration past 4:30 min",
            "baseline": 220,
            "target": 270,
            "unit": "seconds",
            "current": 220
          }
        ]
      }
    ]
  }
  ```

---

### 2. List OKRs
* **Route**: `GET /api/v1/okrs?platform=youtube&status=SUGGESTED,ACCEPTED`
* **Response (200 OK)**: Returns list of OKRs filtered by platform and status badges.

---

### 3. Update OKR Status / Edit Targets
* **Route**: `PATCH /api/v1/okrs/:id`
* **Body**:
  ```json
  {
    "status": "ACCEPTED",
    "keyResults": [
      {
        "id": "kr_1",
        "target": 5.2
      }
    ]
  }
  ```
* **Response (200 OK)**: Returns updated OKR model with status badge changed to `ACCEPTED`.

---

## 5. Prisma Schema Alignment

The engine maps directly to the existing Prisma database schema:

```prisma
enum OkrStatus {
  SUGGESTED
  ACCEPTED
  DISMISSED
}

model Okr {
  id            String    @id @default(cuid())
  userId        String
  integrationId String
  objective     String
  keyResults    Json      // Stored as Array of KeyResult items
  status        OkrStatus @default(SUGGESTED)
  periodStart   DateTime
  periodEnd     DateTime
  createdAt     DateTime  @default(now())

  @@index([userId, integrationId])
  @@index([status])
}
```

---

## 6. Runtime Safety & Error Boundaries (Rules Compliance)

In compliance with [.agents/rules](file:///d:/CODING/coxist/coxistai_app/.agents/rules):

1. **Mandatory `asyncHandler`**: Every OKR route (`/api/v1/okrs/*`) must be wrapped in `asyncHandler`.
2. **Defensive External API & LLM Handlers**:
   - All LLM completions use timeout limits (15 seconds) and safe fallback handling.
   - In case of AI provider timeout or outage, fallback to rule-based template OKRs derived from computed mathematical bounds.
3. **Database Transaction Safety**:
   - Status updates and OKR generation must run inside `prisma.$transaction`.
   - Never call external AI services *inside* an open Prisma transaction lock.
4. **Redis-Backed Distributed Concurrency Lock**:
   - Acquires `coxist:lock:okr_gen:<userId>` with a 30s TTL (`SET NX EX`) to block parallel double-submit requests.

---

## 7. Redis Caching & Invalidation Architecture

To guarantee high-throughput and sub-2ms latency for creators repeatedly accessing cross-platform analytics and reviewing OKRs:

| Key Pattern | Cached Content | TTL | Invalidation Hook |
| :--- | :--- | :--- | :--- |
| `coxist:analytics:<userId>:<platform>:<windowDays>` | 14-day & 30-day snapshot aggregations | 1 hour (3600s) | Flushed when background sync jobs complete for that integration |
| `coxist:okrs:<userId>:<platform>` | Active and suggested OKR records | 15 minutes (900s) | Flushed on `GET /okrs/generate` and `PATCH /okrs/:id` mutations |
| `coxist:lock:okr_gen:<userId>` | Distributed generation lock | 30 seconds | Released in `finally` block upon completion |

### Graceful Degradation
Redis operates as an acceleration cache, not a hard single point of failure. If Redis experiences network downtime or connection errors, the `RedisCacheUtil` automatically degrades to querying PostgreSQL directly via Prisma without interrupting creator workflows.

# CoxistAI: Strategic OKR Engine Architecture & AI Integration

This document defines the comprehensive architecture, end-to-end operational workflow, AI tool orchestration, and data contracts for the **Strategic OKR (Objectives and Key Results) Engine** in CoxistAI.

---

## 1. Executive Overview

The CoxistAI OKR Engine bridges the gap between passive cross-platform analytics and decisive creator action. Instead of presenting raw graphs or applying hardcoded, static threshold rules (e.g. arbitrary `ctr <= 4%`), CoxistAI uses an intelligent, dynamic tool execution architecture:

1. **Sequential Multi-Platform Data Collection**: The tool runner queries and returns real analytical snapshot data from each connected creator channel (**YouTube**, **Instagram**, **Facebook**) **one by one**.
2. **AI Dynamic Reasoning & Underperformance Detection**: The AI analyzes the actual trends, historical baselines, and configured **Identity Pills** across platforms. The AI determines what is underperforming or lower than expected dynamically, providing tailored strategic suggestions.
3. **Dual Visual Badging (Platform Tag + Status Tag)**: Every generated OKR is tagged with an immediate **Platform Tag** (e.g. `[YouTube]`, `[Instagram]`, `[Facebook]`) alongside its **Status Badge** (`SUGGESTED`, `ACCEPTED`, `DISMISSED`) so creators instantly recognize at a glance which specific platform requires attention.

```mermaid
flowchart TD
    Client["Client Request (/api/v1/okrs/generate)"] --> Controller["OkrController"]
    Controller --> Orchestrator["OkrOrchestratorService"]

    subgraph Dynamic Multi-Platform Collection
        Orchestrator --> ToolYT["1. Tool: Fetch YouTube Analytics"]
        Orchestrator --> ToolIG["2. Tool: Fetch Instagram Analytics"]
        Orchestrator --> ToolFB["3. Tool: Fetch Facebook Analytics"]
    end

    ToolYT --> Aggregator["Cross-Platform Snapshot Collector"]
    ToolIG --> Aggregator
    ToolFB --> Aggregator

    Aggregator --> LLM["AI Model (Strategist Engine)"]
    LLM --> Decision["AI Identifies Underperforming Metrics & Proposes OKRs"]
    Decision --> Persist["Persist OKRs with Platform Tag & Status SUGGESTED"]
    Persist --> Client
```

---

## 2. Core Architectural Principles

1. **Zero Hardcoded Metric Rules**: **No metrics are hardcoded** (e.g. no arbitrary `ctr <= 4.0%` or `reach <= -20%`). What is considered "low" depends entirely on the creator's channel size, past performance, format, and platform context. The tool retrieves actual performance numbers from each platform one by one, and the AI evaluates relative trend shifts dynamically.
2. **Sequential Platform Extraction**: The analytical tool queries each connected platform individually (`YouTube` $\rightarrow$ `Instagram` $\rightarrow$ `Facebook`), ensuring clean data contracts, isolated failure boundaries, and comprehensive cross-platform context before AI synthesis.
3. **Dual-Badge Visibility**: Every OKR card surfaces a prominent **Platform Tag** alongside its **Status Badge** so the creator immediately sees which distribution channel needs attention without searching through tabs.
4. **Data Sufficiency Threshold**: OKR generation requires at least **14 to 28 days of synchronized snapshot data**. Accounts with insufficient history receive a structured `NEED_MORE_DATA` state rather than speculative recommendations.
5. **Creator Sovereignty**: The AI proposes; the creator decides. Every suggested OKR defaults to `SUGGESTED` and only transitions to `ACCEPTED` or `DISMISSED` when the creator interacts with the readable status badges.

---

## 3. End-to-End Operational Workflow

### Phase 1: Frontend Request & Dual Badging System
Creators navigate to the OKR / Goal setting view on the dashboard or trigger manual regeneration via `POST /api/v1/okrs/generate`.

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

When `POST /api/v1/okrs/generate` is received, the backend executes verification with a Redis cache-aside layer to ensure sub-2ms retrieval for frequently accessed metrics:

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

### Phase 3: Sequential Multi-Platform Data Collection (Zero Hardcoded Rules)

Instead of applying static, hardcoded threshold rules in code (e.g. arbitrary `ctr < 4.0%`), the tool queries each connected platform **one by one**:

1. **Platform 1 Extraction (YouTube)**:
   - Tool retrieves YouTube snapshot metrics: Impressions, CTR, Views, Average View Duration, Subscriber Growth, Top Content retention curves.
   - Injects YouTube-specific **Identity Pills** (e.g., `#in-depth-tutorials`).
2. **Platform 2 Extraction (Instagram)**:
   - Tool retrieves Instagram snapshot metrics: Accounts Reached, Impressions, Reel 3-Second Retention, Saves, Shares, Engagement Rate.
   - Injects Instagram-specific **Identity Pills** (e.g., `#quick-lifestyle-reels`).
3. **Platform 3 Extraction (Facebook)**:
   - Tool retrieves Facebook snapshot metrics: Page Reach, Post Engagements, Video Views, Follower Net Change.
   - Injects Facebook-specific **Identity Pills** (e.g., `#community-discussions`).

Each platform's trailing 14-day performance and historical 30-day baseline are assembled into a clean comparative structure:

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
      "platform": "INSTAGRAM",
      "pills": ["quick-recipes", "behind-the-scenes"],
      "trailing14Days": { "reach": 85000, "reelRetention3s": 31.2, "engagementRate": 2.1 },
      "prior30DaysBaseline": { "reach": 120000, "reelRetention3s": 42.0, "engagementRate": 3.4 }
    }
  ]
}
```

---

### Phase 4: Dynamic AI Analysis & OKR Synthesis

At the final stage, all collected platform datasets are passed into the AI Model (or Strategist Agent).

1. **Cross-Platform Trend Analysis**:
   - The AI inspects the returned platform data dynamically without arbitrary static formulas.
   - Determines which metrics are genuinely lagging or underperforming relative to the creator's individual channel history and niche Identity Pills.
2. **Platform-Tagged OKR Generation**:
   - The AI crafts 1 to 3 targeted OKRs.
   - **Crucial Requirement**: Every OKR is explicitly tagged with its target `platform` (`YOUTUBE`, `INSTAGRAM`, or `FACEBOOK`) so the frontend immediately renders the corresponding **Platform Tag** badge.
   - Proposes realistic quantitative targets derived from the creator's actual baselines.

#### System Prompt Blueprint:
```text
You are CoxistAI's Senior Creator Growth Strategist.
You have been provided with real analytical performance data collected sequentially from all of the creator's connected platforms.

Instructions:
1. Examine the performance across all connected platforms. Identify which platforms and metrics are underperforming or showing declining momentum relative to their past baseline.
2. Calibrate all insights to the creator's platform-specific Identity Pills.
3. Formulate 1 to 3 high-impact OKRs.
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
* **Route**: `POST /api/v1/okrs/generate`
* **Headers**: `Authorization: Bearer <token>`
* **Body** (optional):
  ```json
  {
    "platform": "YOUTUBE",
    "forceFresh": false
  }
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
5. **Redis Sliding-Window Rate Limiting**:
   - `POST /api/v1/okrs/generate` is strictly rate-limited via `coxist:ratelimit:okr:<userId>` to **3 requests per user per 24 hours**.

---

## 7. Redis Caching & Invalidation Architecture

To guarantee high-throughput and sub-2ms latency for creators repeatedly accessing cross-platform analytics and reviewing OKRs:

| Key Pattern | Cached Content | TTL | Invalidation Hook |
| :--- | :--- | :--- | :--- |
| `coxist:analytics:<userId>:<platform>:<windowDays>` | 14-day & 30-day snapshot aggregations | 1 hour (3600s) | Flushed when background sync jobs complete for that integration |
| `coxist:okrs:<userId>:<platform>` | Active and suggested OKR records | 15 minutes (900s) | Flushed on `POST /okrs/generate` and `PATCH /okrs/:id` mutations |
| `coxist:lock:okr_gen:<userId>` | Distributed generation lock | 30 seconds | Released in `finally` block upon completion |
| `coxist:ratelimit:okr:<userId>` | Daily generation quota counter | 24 hours (86400s) | Natural 24h expiration |

### Graceful Degradation
Redis operates as an acceleration cache, not a hard single point of failure. If Redis experiences network downtime or connection errors, the `RedisCacheUtil` automatically degrades to querying PostgreSQL directly via Prisma without interrupting creator workflows.

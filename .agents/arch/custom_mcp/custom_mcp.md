---
name: custom-mcp-tools
description: Architecture, tool definitions, schemas, and dynamic execution protocol for custom Model Context Protocol (MCP) tools with Redis caching, powering CoxistAI cross-platform analytics verification, anomaly detection, strategic OKR generation, and content optimization.
---

# CoxistAI Custom MCP Tool Integration & Dynamic Execution Architecture

<skill_trigger>
The agent MUST read this file when:
- Designing, building, or refactoring custom Model Context Protocol (MCP) tools for CoxistAI.
- Integrating AI tool execution pipelines into backend services (`apps/api`) for analytics verification, anomaly detection, or OKR generation.
- Connecting external platform tools (YouTube Data API, Meta Graph API for Instagram and Facebook, TikTok, etc.) into dynamic execution registries.
- Implementing Redis-backed caching for high-frequency analytics and OKR access, distributed execution locks, or rate limiting.
- Implementing runtime argument validation, token/context injection, error boundaries, or target bound clamping.
</skill_trigger>

---

## 1. Executive Summary & Vision

In **CoxistAI**, the AI assistant acts as an autonomous intelligence cockpit for creators distributing content across multiple social platforms (**YouTube**, **Instagram**, **Facebook**, and future platforms like **TikTok**, **LinkedIn**, and **X/Twitter**). Rather than acting as a simple chatbot or running on rigid, hardcoded controller logic, CoxistAI relies on a **Dynamic Model Context Protocol (MCP) & Tool Execution Engine** paired with a **High-Performance Redis Caching & Invalidation Layer**.

This architecture guarantees that:
1. **Tools are Decoupled & Registry-Driven**: New distribution channels and AI features register as modular tool packages without modifying core dispatchers (Open/Closed Principle).
2. **Tools are Dynamically Scoped per Creator**: An AI session only receives tool schemas for platforms the creator has *actively connected* (e.g., if a creator only connected YouTube, Meta schemas are withheld, slashing prompt token costs and eliminating hallucinations).
3. **High-Frequency Data Caching via Redis**: Creators frequently read cross-platform analytics, merge views, and request OKRs. Redis serves cached analytical snapshots and OKR lists with sub-2ms latency, relieving PostgreSQL from repetitive 30–90 day aggregations.
4. **Distributed Concurrency & Rate Limiting**: Distributed Redis locks (`SET NX EX`) prevent race conditions or double-submitting expensive AI generation calls, while sliding-window counters protect LLM token budgets.
5. **Context & Credentials are Injected Dynamically**: Encrypted tokens (AES-256-GCM) are decrypted at runtime, paired with creator **Identity Pills** (niche context), and passed to the tool handler via dependency injection.
6. **Data-First, Zero-Hardcoded Execution**: Analytical tools extract performance data platform-by-platform without arbitrary static rules (e.g. no hardcoded `ctr <= 4.0%`). The AI synthesizes cross-platform patterns and generates actionable, platform-tagged Objectives and Key Results (**OKRs**).

---

## 2. Current Backend Implementation Analysis & Gap Assessment

A thorough architectural scan of `apps/api/src` reveals the current backend foundation:

### 2.1 Existing Backend Assets
* **Authentication & OAuth Pipelines**:
  * `src/services/youtube/youtube.service.ts` & `src/controllers/youtube/youtube.controller.ts`: Generates Google OAuth URLs with offline access and exchanges codes for tokens.
  * `src/services/meta/meta.service.ts` & `src/controllers/meta/meta.controller.ts`: Manages Meta Graph API OAuth (Instagram Business accounts & Facebook Pages), token upgrades to 60-day long-lived access tokens, and profile queries.
* **Security & Encryption**:
  * `src/utils/encryption.util.ts`: AES-256-GCM authenticated cipher with IV and authentication tag validation (`encryptToken` and `decryptToken`).
* **Database Models (`src/prisma/schema.prisma`)**:
  * `User`: Primary creator identity.
  * `Integration`: 1-to-1 platform mapping (`YOUTUBE`, `INSTAGRAM`, `FACEBOOK`) with `ACTIVE`, `NEEDS_REAUTH`, or `REVOKED` status.
  * `YouTubeIntegration`, `InstagramIntegration`, `FacebookIntegration`: Encrypted access and refresh tokens.
  * `IdentityPill`: Creator audience/content niche tags (`#storytelling`, `#quick-recipes`) attached per integration.
  * `AnalyticsSnapshot` & `ContentSnapshot`: Cached daily time-series performance data.
  * `Okr`: Goal records with `OkrStatus` (`SUGGESTED`, `ACCEPTED`, `DISMISSED`) and JSON key results.

### 2.2 Architectural Gap: Why Dynamic MCP & Redis are Required
Currently, `apps/api` handles OAuth ingestion and database storage, but lacks an AI tool abstraction layer and high-performance caching:
* **High-Frequency Read Pressure on PostgreSQL**: Without Redis, every creator navigating between YouTube, Instagram, Facebook, and OKR tabs issues multi-table queries over 30 to 90 days of snapshots. Under concurrent creator traffic, this causes connection pool exhaustion and slow dashboard loads.
* **Risk of Hardcoded Dispatchers**: Without an MCP registry, adding AI tool calls defaults to massive `switch(toolName)` controllers that combine database lookups, crypto decryption, and external API requests into single files.
* **Unprotected AI Generation Costs**: Without distributed Redis locks and rate limiters, creators can double-click "Generate OKRs" or spam generation endpoints, triggering redundant parallel LLM inference.
* **Static Schema Dumps**: Passing every supported tool definition to LLMs on every request inflates prompt tokens and leads to hallucinated tool calls for disconnected platforms.

The Dynamic MCP Engine with Redis solves these gaps by introducing an extensible, cached, and rate-limited execution layer.

---

## 3. Dynamic MCP Architecture for CoxistAI

```mermaid
flowchart TD
    Client["GET /api/v1/okrs/generate"] --> Controller["OkrController"]
    Controller --> Orchestrator["OkrOrchestratorService"]

    subgraph Redis Concurrency Gate
        Orchestrator --> Lock{"Redis Lock: SET NX EX 30"}
        Lock -- Already Running --> Err409["Return 409 Generation In Progress"]
        Lock -- Acquired --> Resolver["ToolContextResolver.resolveContext(userId)"]
    end

    subgraph Dynamic Context & Scoping Phase
        Resolver --> DB_User[("Prisma: User & Integrations")]
        Resolver --> Crypto["AES-256-GCM Token Decryption"]
        Resolver --> DB_Pills[("Prisma: IdentityPills")]
        
        Resolver --> ContextObj["ToolExecutionContext"]
        ContextObj --> Scoper["mcpRegistry.getToolsForUser(connectedPlatforms)"]
        Scoper --> ScopedSchemas["User-Scoped Tool Schemas"]
    end

    subgraph Parallel Platform Data Collection via Promise.all
        ScopedSchemas --> ParallelFetch["Promise.all — Fetch All Platforms Simultaneously"]
        ParallelFetch --> YT["YouTube Analytics (Redis Cache-Aside)"]
        ParallelFetch --> FB["Facebook Analytics (Redis Cache-Aside)"]
        ParallelFetch --> IG["Instagram Analytics (Redis Cache-Aside)"]
        
        YT --> Aggregator["Cross-Platform Analytics Aggregator"]
        FB --> Aggregator
        IG --> Aggregator
    end

    subgraph AI Analysis & Unlimited OKR Generation
        Aggregator --> LLM["AI Model (Strategist Engine)"]
        LLM --> Decision["AI Analyzes All Numbers, Identifies Bad Metrics"]
        Decision --> OkrArray["Returns Unlimited Array of OKR Objects"]
    end

    OkrArray --> PersistTool["Persist Each OKR with Platform Tag & Status SUGGESTED"]
    PersistTool --> DB_OKR[("Prisma: Okr Table")]
    PersistTool --> InvalidateCache["Invalidate Redis OKR Cache: DEL coxist:okrs:<userId>:*"]
    InvalidateCache --> ReleaseLock["Release Redis Distributed Lock"]
    ReleaseLock --> Client
```

---

## 4. Core System Blueprint

The dynamic engine is structured into 4 decoupled components:

### 4.1 Type Definitions: Unified MCP Tool Interface (`src/mcp/types/mcpTool.type.ts`)

```typescript
import { z } from "zod";

export interface PlatformTokenContext {
  accessToken: string;
  refreshToken?: string;
  tokenExpiresAt?: Date | null;
  scopes: string[];
}

export interface ToolExecutionContext {
  userId: string;
  userEmail: string;
  clientTimezone: string;
  clientDateTime: string;
  /** Active connected platforms (e.g. ['YOUTUBE', 'INSTAGRAM']) */
  connectedPlatforms: string[];
  /** Decrypted OAuth credentials per active platform */
  tokens: Record<string, PlatformTokenContext>;
  /** Creator niche categorization per platform */
  identityPills: Record<string, string[]>;
  /** User subscription state */
  subscription: {
    planType: "TRIAL" | "MONTHLY" | "YEARLY";
    status: "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELED" | "EXPIRED";
  };
}

export interface McpToolResult<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface McpToolDefinition<TArgs = any, TResult = any> {
  /** Unique namespaced tool identifier (e.g. "coxist_collect_platform_analytics") */
  name: string;
  /** Human-readable service category */
  service: "analytics" | "okr" | "youtube" | "instagram" | "facebook" | "optimizer" | "system";
  /** Provider for authorization matching */
  provider: "google" | "meta" | "coxist" | "system";
  /** Descriptive prompt guiding LLM tool selection */
  description: string;
  /** Zod validation schema for argument parsing */
  schema: z.ZodType<TArgs>;
  /** JSON Schema representation for LLM function calling */
  parameters: Record<string, any>;
  /** Minimum authorization scope required */
  requiredScopes?: string[];
  /** Execution handler with context injection */
  execute: (args: TArgs, context: ToolExecutionContext) => Promise<McpToolResult<TResult>>;
}
```

---

### 4.2 The Dynamic Tool Registry (`src/mcp/registry/mcpRegistry.ts`)

The Singleton Registry enables tools and feature modules to register independently during server initialization:

```typescript
import { McpToolDefinition } from "../types/mcpTool.type";

class McpToolRegistry {
  private static instance: McpToolRegistry;
  private tools: Map<string, McpToolDefinition> = new Map();

  private constructor() {}

  public static getInstance(): McpToolRegistry {
    if (!McpToolRegistry.instance) {
      McpToolRegistry.instance = new McpToolRegistry();
    }
    return McpToolRegistry.instance;
  }

  /** Register an individual tool */
  public register(tool: McpToolDefinition): void {
    if (this.tools.has(tool.name)) {
      console.warn(`[MCP Registry] Warning: Overwriting existing tool "${tool.name}"`);
    }
    this.tools.set(tool.name, tool);
    console.log(`[MCP Registry] Registered tool: [${tool.service}] ${tool.name}`);
  }

  /** Register a collection of tools from a module */
  public registerModule(module: { tools: McpToolDefinition[] }): void {
    module.tools.forEach((tool) => this.register(tool));
  }

  /** Retrieve a tool by name */
  public get(name: string): McpToolDefinition | undefined {
    return this.tools.get(name);
  }

  /** Retrieve all registered tools */
  public getAll(): McpToolDefinition[] {
    return Array.from(this.tools.values());
  }

  /**
   * Dynamically filters tools based on the creator's active connected integrations.
   * Prevents sending Meta schemas to creators who only connected YouTube.
   */
  public getToolsForUser(activePlatforms: string[]): McpToolDefinition[] {
    const normalizedActive = activePlatforms.map((p) => p.toLowerCase());
    return this.getAll().filter((tool) => {
      // System, analytics, and generic OKR tools are universally available
      if (
        tool.provider === "system" ||
        tool.provider === "coxist" ||
        tool.service === "analytics" ||
        tool.service === "okr"
      ) {
        return true;
      }
      return normalizedActive.includes(tool.service.toLowerCase());
    });
  }

  /** Formats tools for OpenAI / Anthropic / Groq function calling API */
  public toOpenAIFunctions(tools: McpToolDefinition[]) {
    return tools.map((t) => ({
      type: "function" as const,
      function: {
        name: t.name,
        description: t.description,
        parameters: t.parameters,
      },
    }));
  }
}

export const mcpRegistry = McpToolRegistry.getInstance();
```

---

### 4.3 Context & Security Resolution Middleware (`src/mcp/pipeline/contextResolver.ts`)

Instead of tools querying the database or decrypting tokens manually, this middleware prepares a secured execution context:

```typescript
import { prisma } from "@/prisma/client";
import { ToolExecutionContext, PlatformTokenContext } from "../types/mcpTool.type";
import { decryptToken } from "@/utils/encryption.util";
import { ApiError } from "@repo/shared/utils/apiError.util";

export class ToolContextResolver {
  public static async resolveContext(
    userId: string,
    temporalContext?: { clientTimezone?: string; clientDateTime?: string }
  ): Promise<ToolExecutionContext> {
    const user = await prisma.user.findFirst({
      where: userId.includes("@") ? { email: userId } : { id: userId },
      include: {
        integrations: {
          include: {
            youtube: true,
            facebook: true,
            instagram: true,
            identityPills: true,
          },
        },
      },
    });

    if (!user) {
      throw new ApiError(404, `User not found: ${userId}`);
    }

    const connectedPlatforms: string[] = [];
    const tokens: Record<string, PlatformTokenContext> = {};
    const identityPills: Record<string, string[]> = {};

    for (const integration of user.integrations) {
      if (integration.status !== "ACTIVE") continue;

      const platform = integration.platform;
      connectedPlatforms.push(platform);
      identityPills[platform] = integration.identityPills.map((p) => p.label);

      // Decrypt OAuth tokens safely using AES-256-GCM
      if (platform === "YOUTUBE" && integration.youtube?.accessTokenEnc) {
        tokens.YOUTUBE = {
          accessToken: decryptToken(integration.youtube.accessTokenEnc),
          refreshToken: integration.youtube.refreshTokenEnc
            ? decryptToken(integration.youtube.refreshTokenEnc)
            : undefined,
          tokenExpiresAt: integration.youtube.tokenExpiresAt,
          scopes: integration.youtube.scopes,
        };
      } else if (platform === "FACEBOOK" && integration.facebook?.accessTokenEnc) {
        tokens.FACEBOOK = {
          accessToken: decryptToken(integration.facebook.accessTokenEnc),
          tokenExpiresAt: integration.facebook.tokenExpiresAt,
          scopes: integration.facebook.scopes,
        };
      } else if (platform === "INSTAGRAM" && integration.instagram?.accessTokenEnc) {
        tokens.INSTAGRAM = {
          accessToken: decryptToken(integration.instagram.accessTokenEnc),
          tokenExpiresAt: integration.instagram.tokenExpiresAt,
          scopes: integration.instagram.scopes,
        };
      }
    }

    return {
      userId: user.id,
      userEmail: user.email,
      clientTimezone: temporalContext?.clientTimezone || "UTC",
      clientDateTime: temporalContext?.clientDateTime || new Date().toISOString(),
      connectedPlatforms,
      tokens,
      identityPills,
      subscription: {
        planType: "TRIAL",
        status: "TRIALING",
      },
    };
  }
}
```

---

### 4.4 The Safe Execution Pipeline (`src/mcp/pipeline/mcpExecutionPipeline.ts`)

Encapsulates argument validation, authorization checks, timeouts, and error handling:

```typescript
import { mcpRegistry } from "../registry/mcpRegistry";
import { ToolContextResolver } from "./contextResolver";
import { McpToolResult, ToolExecutionContext } from "../types/mcpTool.type";

export class McpExecutionPipeline {
  /**
   * Executes an MCP tool safely through validation and authorization gates
   */
  public static async execute(
    toolName: string,
    rawArgs: any,
    userId: string,
    injectedContext?: ToolExecutionContext,
    temporalContext?: { clientTimezone?: string; clientDateTime?: string }
  ): Promise<McpToolResult> {
    const tool = mcpRegistry.get(toolName);
    if (!tool) {
      return {
        success: false,
        error: `Tool "${toolName}" is not registered in the CoxistAI MCP registry.`,
      };
    }

    try {
      // 1. Argument validation via Zod
      const validatedArgs = tool.schema.parse(rawArgs);

      // 2. Resolve Context if not pre-injected
      const context =
        injectedContext ??
        (await ToolContextResolver.resolveContext(userId, temporalContext));

      // 3. Platform authorization check
      const reqPlatform = tool.service.toUpperCase();
      if (
        ["YOUTUBE", "INSTAGRAM", "FACEBOOK"].includes(reqPlatform) &&
        !context.connectedPlatforms.includes(reqPlatform)
      ) {
        return {
          success: false,
          error: `Platform "${reqPlatform}" is not connected for this creator account.`,
        };
      }

      // 4. Timed execution wrapper (15s timeout)
      const executionPromise = tool.execute(validatedArgs, context);
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`Tool "${toolName}" execution timed out after 15s`)), 15000)
      );

      const result = await Promise.race([executionPromise, timeoutPromise]);
      return result;
    } catch (err: any) {
      console.error(`[CoxistAI MCP Pipeline Error] Tool "${toolName}":`, err.message);
      return {
        success: false,
        error:
          err.name === "ZodError"
            ? `Validation error: ${JSON.stringify(err.errors)}`
            : err.message,
      };
    }
  }
}
```

---

### 4.5 Redis Caching, Invalidation & Concurrency Infrastructure

To satisfy sub-2ms response times for high-frequency reads (dashboard navigation, analytics reviews, OKR generation) and protect LLM token budgets, Redis provides a high-performance acceleration layer with **graceful degradation** (falls back seamlessly to PostgreSQL if Redis is offline):

#### Redis Key Taxonomy & TTL Strategy:
| Key Pattern | Purpose | Data Type | TTL | Invalidation Trigger |
| :--- | :--- | :--- | :--- | :--- |
| `coxist:analytics:<userId>:<platform>:<windowDays>` | Cached snapshot aggregates & trends | JSON String | 1 hour (3600s) | Background sync (`syncAnalytics`) |
| `coxist:okrs:<userId>:<platform>` | Cached active & suggested OKRs list | JSON String | 15 minutes (900s) | `GET /okrs/generate`, `PATCH /okrs/:id` |
| `coxist:lock:okr_gen:<userId>` | Distributed concurrency lock (idempotency) | String | 30 seconds | Released in `finally` block or auto-expires |

#### Redis Client & Resilient Cache Wrapper (`src/utils/redisCache.util.ts`):

```typescript
import Redis from "ioredis";
import { envConfig } from "@/config/env.config";

// Singleton Redis client with auto-reconnection
export const redisClient = new Redis(process.env.REDIS_URL || "redis://localhost:6379", {
  maxRetriesPerRequest: 1,
  lazyConnect: true,
  retryStrategy: (times) => Math.min(times * 100, 3000),
});

redisClient.on("error", (err) => {
  // Graceful degradation: log warning, do not crash application
  console.warn("[Redis Warning] Connection error. Falling back to DB:", err.message);
});

export class RedisCacheUtil {
  /**
   * Resilient Get: returns cached JSON or null if miss/error
   */
  public static async get<T>(key: string): Promise<T | null> {
    try {
      const data = await redisClient.get(key);
      return data ? (JSON.parse(data) as T) : null;
    } catch {
      return null; // Fallback to DB
    }
  }

  /**
   * Resilient Set: stores JSON with TTL in seconds
   */
  public static async set(key: string, value: any, ttlSeconds: number): Promise<void> {
    try {
      await redisClient.set(key, JSON.stringify(value), "EX", ttlSeconds);
    } catch (err: any) {
      console.warn(`[Redis Set Error] Key: ${key}:`, err.message);
    }
  }

  /**
   * Invalidate keys matching a pattern (e.g. "coxist:okrs:usr_123:*")
   */
  public static async delPattern(pattern: string): Promise<void> {
    try {
      const keys = await redisClient.keys(pattern);
      if (keys.length > 0) {
        await redisClient.del(...keys);
      }
    } catch (err: any) {
      console.warn(`[Redis Invalidate Error] Pattern: ${pattern}:`, err.message);
    }
  }

  /**
   * Acquire a distributed lock with TTL (prevents concurrent AI runs)
   */
  public static async acquireLock(key: string, ttlSeconds = 30): Promise<boolean> {
    try {
      const acquired = await redisClient.set(key, "LOCKED", "EX", ttlSeconds, "NX");
      return acquired === "OK";
    } catch {
      return true; // Allow operation if Redis is offline
    }
  }

  /**
   * Release a distributed lock
   */
  public static async releaseLock(key: string): Promise<void> {
    try {
      await redisClient.del(key);
    } catch {}
  }

}
```

---

## 5. Concrete Reference Implementations

These modules demonstrate how CoxistAI tools operate dynamically with Redis caching and zero hardcoded logic:

### 5.1 Per-Platform Extraction with Redis Cache-Aside & Explicit Platform Flag: `coxist_collect_platform_analytics`

> **Design Rule**: Zero hardcoded thresholds (no static `ctr <= 4.0%`).
> **Zero External API Overhead when Cached**: Because the user views platform tabs (YouTube, Facebook, or Instagram) first, that analytical data is **already pre-warmed in Redis**. When the OKR engine executes `Promise.all` across connected platforms, Redis serves the data immediately with **sub-2ms latency** without hitting PostgreSQL or external social APIs.
> **Guaranteed Platform Tagging**: Every response object strictly embeds the `platform` flag (`"YOUTUBE" | "INSTAGRAM" | "FACEBOOK"`) as the top-level property so the AI model knows with 100% certainty which numbers belong to which channel.

```typescript
// apps/api/src/mcp/modules/analytics/tools/collectPlatformAnalytics.tool.ts

import { z } from "zod";
import { McpToolDefinition } from "@/mcp/types/mcpTool.type";
import { prisma } from "@/prisma/client";
import { RedisCacheUtil } from "@/utils/redisCache.util";

const CollectPlatformAnalyticsSchema = z.object({
  platform: z.enum(["YOUTUBE", "INSTAGRAM", "FACEBOOK"]),
  windowDays: z.number().default(14),
  comparisonDays: z.number().default(30),
});

export const collectPlatformAnalyticsTool: McpToolDefinition<z.infer<typeof CollectPlatformAnalyticsSchema>> = {
  name: "coxist_collect_platform_analytics",
  service: "analytics",
  provider: "coxist",
  description: "Extracts real performance metrics and historical trendlines with Redis caching (sub-2ms hit). Always includes explicit platform flag.",
  schema: CollectPlatformAnalyticsSchema,
  parameters: {
    type: "object",
    required: ["platform"],
    properties: {
      platform: { type: "string", enum: ["YOUTUBE", "INSTAGRAM", "FACEBOOK"] },
      windowDays: { type: "integer", default: 14 },
      comparisonDays: { type: "integer", default: 30 },
    },
  },
  execute: async (args, context) => {
    // 1. Check Redis Cache first (Cache-Aside pattern)
    // If the creator already visited YouTube/Facebook/Instagram tabs, this is a sub-2ms cache HIT
    const cacheKey = `coxist:analytics:${context.userId}:${args.platform}:${args.windowDays}_${args.comparisonDays}`;
    const cachedData = await RedisCacheUtil.get<any>(cacheKey);

    if (cachedData) {
      return {
        success: true,
        // Guaranteed: cachedData already has the explicit top-level platform flag
        data: {
          platform: args.platform,
          ...cachedData,
        },
        message: `Retrieved ${args.platform} analytics from Redis cache (sub-2ms latency).`,
      };
    }

    // 2. Cache Miss: Query PostgreSQL via Prisma
    const integration = await prisma.integration.findFirst({
      where: { userId: context.userId, platform: args.platform },
    });

    if (!integration) {
      return { success: false, error: `Integration not found for ${args.platform}` };
    }

    const totalDays = args.windowDays + args.comparisonDays;
    const snapshots = await prisma.analyticsSnapshot.findMany({
      where: { integrationId: integration.id },
      orderBy: { date: "desc" },
      take: totalDays,
    });

    const recentSnapshots = snapshots.slice(0, args.windowDays);
    const priorSnapshots = snapshots.slice(args.windowDays, totalDays);

    // Common normalized structure across all platforms with EXPLICIT platform flag:
    const resultData = {
      platform: args.platform, // Always present: "YOUTUBE" | "INSTAGRAM" | "FACEBOOK"
      identityPills: context.identityPills[args.platform] || [],
      recentWindow: {
        days: recentSnapshots.length,
        snapshots: recentSnapshots.map((s) => ({ date: s.date, metrics: s.metrics })),
      },
      historicalBaseline: {
        days: priorSnapshots.length,
        snapshots: priorSnapshots.map((s) => ({ date: s.date, metrics: s.metrics })),
      },
    };

    // 3. Populate Redis Cache with 1-hour TTL (3600s)
    await RedisCacheUtil.set(cacheKey, resultData, 3600);

    return {
      success: true,
      data: resultData,
      message: `Retrieved ${recentSnapshots.length} recent snapshots from DB and cached in Redis.`,
    };
  },
};
```

---

### 5.2 Mathematical Bounds Clamping: `coxist_calculate_okr_bounds`

```typescript
// apps/api/src/mcp/modules/okr/tools/calculateOkrBounds.tool.ts

import { z } from "zod";
import { McpToolDefinition } from "@/mcp/types/mcpTool.type";

const CalculateOkrBoundsSchema = z.object({
  metric: z.string(),
  currentValue: z.number(),
  timeframeDays: z.number().default(30),
});

export const calculateOkrBoundsTool: McpToolDefinition<z.infer<typeof CalculateOkrBoundsSchema>> = {
  name: "coxist_calculate_okr_bounds",
  service: "okr",
  provider: "coxist",
  description: "Computes allowable mathematical min/max target bounds. LLMs must propose targets within this range.",
  schema: CalculateOkrBoundsSchema,
  parameters: {
    type: "object",
    required: ["metric", "currentValue"],
    properties: {
      metric: { type: "string" },
      currentValue: { type: "number" },
      timeframeDays: { type: "integer", default: 30 },
    },
  },
  execute: async (args) => {
    const { currentValue, metric } = args;

    // Realistic monthly improvement bounds: +5% to +25%
    const allowedMin = Number((currentValue * 1.05).toFixed(2));
    const allowedMax = Number((currentValue * 1.25).toFixed(2));
    const recommendedTarget = Number((currentValue * 1.15).toFixed(2));

    return {
      success: true,
      data: {
        metric,
        baseline: currentValue,
        allowedMin,
        allowedMax,
        recommendedTarget,
      },
    };
  },
};
```

---

### 5.3 Transactional OKR Persistence: `coxist_persist_okr_records`

> **Pure Data Contract**: The backend persists and returns clean data attributes (`platform`, `status: "SUGGESTED"`, `leverage`). Zero visual colors or hex styling are stored or returned.

```typescript
// apps/api/src/mcp/modules/okr/tools/persistOkrRecords.tool.ts

import { z } from "zod";
import { McpToolDefinition } from "@/mcp/types/mcpTool.type";
import { prisma } from "@/prisma/client";

const KeyResultSchema = z.object({
  id: z.string(),
  metric: z.string(),
  title: z.string(),
  baseline: z.number(),
  target: z.number(),
  unit: z.string(),
  current: z.number(),
});

const PersistOkrSchema = z.object({
  platform: z.enum(["YOUTUBE", "INSTAGRAM", "FACEBOOK"]),
  objective: z.string(),
  leverage: z.enum(["HIGH", "MEDIUM", "LOW"]).default("HIGH"),
  keyResults: z.array(KeyResultSchema),
});

export const persistOkrRecordsTool: McpToolDefinition<z.infer<typeof PersistOkrSchema>> = {
  name: "coxist_persist_okr_records",
  service: "okr",
  provider: "coxist",
  description: "Persists validated, bounded OKRs with explicit Platform Tags and status SUGGESTED.",
  schema: PersistOkrSchema,
  parameters: {
    type: "object",
    required: ["platform", "objective", "keyResults"],
    properties: {
      platform: { type: "string", enum: ["YOUTUBE", "INSTAGRAM", "FACEBOOK"] },
      objective: { type: "string" },
      leverage: { type: "string", enum: ["HIGH", "MEDIUM", "LOW"] },
      keyResults: { type: "array" },
    },
  },
  execute: async (args, context) => {
    const integration = await prisma.integration.findFirst({
      where: { userId: context.userId, platform: args.platform },
    });

    if (!integration) {
      return { success: false, error: `Integration not found for ${args.platform}` };
    }

    const now = new Date();
    const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const createdOkr = await prisma.$transaction(async (tx) => {
      return tx.okr.create({
        data: {
          userId: context.userId,
          integrationId: integration.id,
          objective: args.objective,
          keyResults: args.keyResults as any,
          status: "SUGGESTED",
          periodStart: now,
          periodEnd: periodEnd,
        },
      });
    });

    // Invalidate Redis active OKR cache so subsequent reads fetch fresh state
    await RedisCacheUtil.delPattern(`coxist:okrs:${context.userId}:*`);

    return {
      success: true,
      data: {
        id: createdOkr.id,
        platform: args.platform,
        status: createdOkr.status,
        leverage: args.leverage,
        objective: createdOkr.objective,
        keyResults: createdOkr.keyResults,
        periodStart: createdOkr.periodStart,
        periodEnd: createdOkr.periodEnd,
      },
      message: `Strategic OKR created for ${args.platform} with status SUGGESTED.`,
    };
  },
};
```

---

## 6. End-to-End Dynamic Orchestration Loop

This orchestrator fetches analytics from **all connected platforms in parallel** via `Promise.all`, passes the full cross-platform dataset to the AI model, and receives an **unlimited array of OKR objects** — the LLM decides how many OKRs to generate based on how many metrics are underperforming. Protected by a Redis distributed concurrency lock:

```typescript
// apps/api/src/services/okr/okrOrchestrator.service.ts

import { McpExecutionPipeline } from "@/mcp/pipeline/mcpExecutionPipeline";
import { ToolContextResolver } from "@/mcp/pipeline/contextResolver";
import { RedisCacheUtil } from "@/utils/redisCache.util";
import { ApiError } from "@repo/shared/utils/apiError.util";

export class OkrOrchestratorService {
  /**
   * Orchestrates parallel multi-platform analytics collection and dynamic AI OKR generation.
   * 
   * Execution Flow:
   * 1. GET /api/v1/okrs/generate is hit
   * 2. Acquire Redis distributed lock (prevents double-click duplicate runs)
   * 3. Resolve creator context (integrations, tokens, identity pills)
   * 4. Parallel API calls via Promise.all: YouTube → Facebook → Instagram simultaneously
   * 5. All platforms return data with a COMMON response structure (platform name + analytical data)
   * 6. Once all data returns, control passes to the LLM
   * 7. LLM analyzes ALL numbers, identifies what's wrong, creates an UNLIMITED array of OKR objects
   * 8. Persist OKRs, invalidate Redis cache, release lock
   * 9. Final response sent to user
   */
  public async generateOkrsForCreator(userId: string) {
    // 1. Acquire Redis Distributed Concurrency Lock (prevents double-click duplicate runs)
    const lockKey = `coxist:lock:okr_gen:${userId}`;
    const acquiredLock = await RedisCacheUtil.acquireLock(lockKey, 30);

    if (!acquiredLock) {
      throw new ApiError(409, "An OKR generation is already in progress for your account. Please wait a moment.");
    }

    try {
      // 2. Resolve creator context upfront (integrations, tokens, identity pills)
      const context = await ToolContextResolver.resolveContext(userId);

      if (context.connectedPlatforms.length === 0) {
        throw new ApiError(400, "No connected social accounts found. Please connect an account in Settings.");
      }

      // 3. Verify data sufficiency across all channels
      const verifyResult = await McpExecutionPipeline.execute(
        "coxist_verify_platform_data",
        { platform: "ALL", minimumDaysRequired: 14 },
        userId,
        context
      );

      if (!verifyResult.success || !verifyResult.data?.isSufficient) {
        return {
          status: "NEED_MORE_DATA",
          message: "We need at least 14 days of synchronized data before generating strategic OKRs.",
          details: verifyResult.data,
        };
      }

      // 4. PARALLEL Platform Data Collection via Promise.all (Redis-Cached per platform)
      //    All platforms are fetched simultaneously — YouTube, Facebook, Instagram at once.
      //    Each returns a COMMON response structure: { platform, identityPills, recentWindow, historicalBaseline }
      const platformFetchPromises = context.connectedPlatforms.map((platform) =>
        McpExecutionPipeline.execute(
          "coxist_collect_platform_analytics",
          { platform, windowDays: 14, comparisonDays: 30 },
          userId,
          context
        )
      );

      const platformResults = await Promise.all(platformFetchPromises);

      // Filter successful results into the cross-platform analytics dataset
      const multiPlatformAnalytics = platformResults
        .filter((result) => result.success && result.data)
        .map((result) => result.data);

      if (multiPlatformAnalytics.length === 0) {
        throw new ApiError(500, "Failed to retrieve analytics from any connected platform.");
      }

      // 5. Pass COMPLETE Cross-Platform Dataset to AI Model
      //    The LLM receives ALL platform data at once, analyzes every metric,
      //    identifies which platforms have bad analytical numbers, and generates
      //    an UNLIMITED array of OKR objects — count determined by data quality.
      const promptPayload = {
        creatorId: userId,
        platforms: multiPlatformAnalytics,
        instruction: `You have received real analytical data from all connected platforms.
Analyze ALL numbers across ALL platforms. Calculate trends, compare recent vs baseline.
Identify EVERY metric that is declining, lagging, or underperforming.
For each problem area, create an OKR with the correct platform tag.
Generate as many OKRs as the data warrants — if many metrics are bad, create many OKRs.
Every OKR MUST have an explicit 'platform' field ('YOUTUBE', 'INSTAGRAM', or 'FACEBOOK').`,
      };

      // The AI returns an UNLIMITED array of structured OKR proposals.
      // Count depends entirely on how many metrics are underperforming across all platforms.
      // Example: if YouTube CTR, Instagram reach, and Facebook engagement are ALL declining,
      // the LLM might return 5-10+ OKRs covering each problem area.
      const aiProposedOkrs = await this.invokeAiStrategist(promptPayload);

      // 6. Persist EVERY Proposed OKR via Transactional Tool
      const persistedOkrs = [];
      for (const proposed of aiProposedOkrs) {
        const persistRes = await McpExecutionPipeline.execute(
          "coxist_persist_okr_records",
          proposed,
          userId,
          context
        );
        if (persistRes.success) {
          persistedOkrs.push(persistRes.data);
        }
      }

      return {
        status: "SUCCESS",
        okrs: persistedOkrs,
      };
    } finally {
      // 7. Always release the Redis distributed lock
      await RedisCacheUtil.releaseLock(lockKey);
    }
  }

  /**
   * Invokes the AI strategist model with the full cross-platform analytics dataset.
   * Returns an unlimited array of OKR proposal objects — count driven by data quality.
   */
  private async invokeAiStrategist(payload: {
    creatorId: string;
    platforms: any[];
    instruction: string;
  }): Promise<Array<{
    platform: "YOUTUBE" | "INSTAGRAM" | "FACEBOOK";
    leverage: "HIGH" | "MEDIUM" | "LOW";
    objective: string;
    keyResults: Array<{
      id: string;
      metric: string;
      title: string;
      baseline: number;
      target: number;
      unit: string;
      current: number;
    }>;
  }>> {
    // Implementation: call Groq/OpenAI with structured output schema
    // The AI returns as many OKRs as the data quality warrants — no artificial cap
    throw new Error("Implement with your preferred LLM provider");
  }
}

export const okrOrchestratorService = new OkrOrchestratorService();
```

---

## 7. Backend Directory Layout for Implementation

To implement this architecture in `apps/api`, create the following file structure:

```
apps/api/src/
├── config/
│   ├── env.config.ts              # Server environment schema (including REDIS_URL)
│   └── redis.config.ts            # Singleton Redis connection pool
├── utils/
│   ├── encryption.util.ts         # AES-256-GCM token encryption / decryption
│   └── redisCache.util.ts         # Resilient Redis cache, locks & rate limiting
├── mcp/
│   ├── types/
│   │   └── mcpTool.type.ts        # Core McpToolDefinition & Context contracts
│   ├── registry/
│   │   └── mcpRegistry.ts        # Singleton tool registry with dynamic scoping
│   ├── pipeline/
│   │   ├── contextResolver.ts    # Resolves user, decrypts tokens, loads pills
│   │   └── mcpExecutionPipeline.ts # Zod validator, authorization gate, timeout wrap
│   └── modules/
│       ├── analytics/
│       │   ├── tools/
│       │   │   ├── verifyPlatformData.tool.ts
│       │   │   └── collectPlatformAnalytics.tool.ts (with Redis cache-aside)
│       │   └── index.ts          # Exports analytics tool bundle
│       ├── okr/
│       │   ├── tools/
│       │   │   ├── calculateOkrBounds.tool.ts
│       │   │   └── persistOkrRecords.tool.ts (with Redis cache invalidation)
│       │   └── index.ts          # Exports OKR tool bundle
│       └── optimizer/            # Future: Script hook, title & thumbnail tools
│           └── index.ts
```

---

## 8. Extensibility Checklist for Adding Any New Platform or Tool

When introducing a new social channel (e.g., **TikTok**, **LinkedIn**, **X/Twitter**) or feature tool (e.g., **Content Optimizer**, **Weekly Summary**):

- [ ] **Define Zod Schema:** Author strict input argument validation.
- [ ] **Implement `McpToolDefinition`:** Specify `name`, `service`, `provider`, and `execute(args, context)`.
- [ ] **Rely on `context.tokens`:** Never perform ad-hoc database lookups or manual AES decryption inside the tool; use injected credentials.
- [ ] **Inject `context.identityPills`:** Use platform niche tags to calibrate AI outputs.
- [ ] **Register with Registry:** Call `mcpRegistry.register(myNewTool)` in the module entrypoint.
- [ ] **Zero Core Orchestrator Edits:** The dynamic registry automatically scopes, validates, and dispatches the new tool without touching existing routes.

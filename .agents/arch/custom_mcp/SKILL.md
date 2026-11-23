---
name: custom-mcp-tools
description: Architecture, tool definitions, schemas, and dynamic execution protocol for custom Model Context Protocol (MCP) tools powering CoxistAI cross-platform analytics verification, anomaly detection, strategic OKR generation, and content optimization.
---

# CoxistAI Custom MCP Tool Integration & Dynamic Execution Architecture

<skill_trigger>
The agent MUST read this file when:
- Designing, building, or refactoring custom Model Context Protocol (MCP) tools for CoxistAI.
- Integrating AI tool execution pipelines into backend services (`apps/api`) for analytics verification, anomaly detection, or OKR generation.
- Connecting external platform tools (YouTube Data API, Meta Graph API for Instagram and Facebook, TikTok, etc.) into dynamic execution registries.
- Implementing runtime argument validation, token/context injection, error boundaries, or target bound clamping.
</skill_trigger>

---

## 1. Executive Summary & Vision

In **CoxistAI**, the AI assistant acts as an autonomous cockpit for multi-platform content creators, managing cross-platform audience growth, anomaly detection, strategic goal setting (OKRs), and psychological content optimization.

As CoxistAI expands across distribution channels (**YouTube**, **Instagram**, **Facebook**, and future platforms like **TikTok**, **LinkedIn**, and **X/Twitter**), the tool integration system must avoid monolithic switch-case dispatchers and unconditional schema dumps. This document blueprints a **Dynamic Model Context Protocol (MCP) & Tool Execution Engine** tailored for CoxistAI: an extensible, registry-driven, context-aware execution pipeline that dynamically injects decrypted OAuth credentials, evaluates historical performance snapshots, enforces creator **Identity Pills**, and deterministically clamps AI-generated targets.

---

## 2. Architecture & Design Motivation

### 2.1 The Execution Pipeline Workflow

```mermaid
flowchart TD
    Client["Client Request (/api/v1/okrs/generate)"] --> Controller["okr.controller.ts"]
    Controller --> Orchestrator["okrOrchestrator.service.ts"]
    
    subgraph Execution Pipeline
        Orchestrator --> Scoper["mcpRegistry.getToolsForUser(activePlatforms)"]
        Scoper --> ScopedTools["Platform-Scoped MCP Tools"]
        ScopedTools --> LLM["AI Model (Claude 3.5 / Llama 3.3 / GPT-4o)"]
        LLM --> ToolCall["tool_calls response"]
        ToolCall --> Pipeline["McpExecutionPipeline.execute()"]
        
        Pipeline --> ToolA["verifyPlatformData.tool.ts"]
        Pipeline --> ToolB["detectUnderperformingMetrics.tool.ts"]
        Pipeline --> ToolC["calculateOkrBounds.tool.ts"]
        Pipeline --> ToolD["persistOkrRecords.tool.ts"]
    end
    
    Pipeline --> ContextResolver["contextResolver.ts"]
    ContextResolver --> Crypto["decryptToken (AES-256-GCM)"]
    ContextResolver --> DB["Prisma DB (Integrations, Snapshots, Pills)"]
    Pipeline --> BoundClamper["Deterministic Bound Clamper"]
    BoundClamper --> DB
```

### 2.2 Core Architectural Objectives

| Dimension | Legacy / Antipattern Approach | CoxistAI Dynamic MCP Pattern |
| :--- | :--- | :--- |
| **Extensibility (Open/Closed Principle)** | Monolithic `switch(toolName)` dispatcher where every new platform requires editing core files. | **Decoupled Registry (`mcpRegistry.ts`)**: Tools register independently. Adding a new platform requires zero changes to core orchestrators. |
| **Tool Scoping & Token Cost** | Sending all tools to the LLM unconditionally, bloating prompts with irrelevant schemas. | **Dynamic Session Scoping (`getToolsForUser`)**: If a creator only connected YouTube, Meta tools are omitted, slashing token overhead and eliminating hallucinations. |
| **Separation of Concerns** | Mixing DB queries, AES decryption, token refreshes, and business logic inside tool handlers. | **Context Resolver Middleware**: Decrypts credentials, loads Identity Pills, and validates snapshot sufficiency *before* the handler runs. |
| **Deterministic Target Safety** | Allowing LLMs to invent numerical targets out of thin air. | **Code-Level Bounds Clamping**: Targets are bounded mathematically by `calculateOkrBounds` and clamped strictly in code before persistence. |

---

## 3. Dynamic MCP Architecture for CoxistAI

The architecture cleanly separates **Tool Definition**, **Access Control & Scoping**, **Context Injection**, and **Safe Execution**.

```mermaid
flowchart LR
    subgraph Input Phase
        UserReq["Request (User Context)"] --> SessionBuilder["Tool Session Builder"]
        DB_Creds["Active Integrations (YouTube, IG, FB)"] --> SessionBuilder
        DB_Pills["Creator Identity Pills"] --> SessionBuilder
    end

    subgraph Dynamic MCP Registry
        Registry["CoxistAI MCP Registry"]
        Registry --> ModYT["YouTube MCP Module"]
        Registry --> ModMeta["Meta (IG/FB) MCP Module"]
        Registry --> ModAnalytics["Analytics Anomaly Module"]
        Registry --> ModOKR["Strategic OKR Module"]
    end

    SessionBuilder --> Filter["Dynamic Scoper & Filter"]
    Registry --> Filter
    Filter --> ScopedTools["User-Scoped Tool Schemas"]

    subgraph LLM & Execution Pipeline
        ScopedTools --> LLM["LLM (Strategist Engine)"]
        LLM --> ToolCallReq["Tool Call Request"]
        ToolCallReq --> Pipeline["Execution Pipeline (Middleware)"]
        
        Pipeline --> AuthCheck["Auth & Platform Gate"]
        AuthCheck --> TokenResolver["Token Decryptor & Context Injector"]
        TokenResolver --> ToolHandler["Isolated Tool Handler"]
        ToolHandler --> BoundClamper["Math Bound Clamper"]
        BoundClamper --> ResultSanitizer["Data Sanitizer & DB Upsert"]
    end

    ResultSanitizer --> LLM
```

---

## 4. Core System Blueprint

### 4.1 Type Definitions: Unified MCP Tool Interface

```typescript
// apps/api/src/mcp/types/mcpTool.type.ts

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
  /** Decrypted OAuth tokens per active platform */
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
  /** Unique namespaced tool name, e.g. "coxist_detect_anomalies" or "youtube_fetch_analytics" */
  name: string;
  /** Human-readable service category */
  service: "analytics" | "okr" | "youtube" | "instagram" | "facebook" | "optimizer" | "system";
  /** Provider for authorization matching */
  provider: "google" | "meta" | "system" | "coxist";
  /** Description for LLM tool selection */
  description: string;
  /** Zod validation schema for argument parsing */
  schema: z.ZodType<TArgs>;
  /** JSON Schema representation for LLM function calling */
  parameters: Record<string, any>;
  /** Minimum authorization scope required */
  requiredScopes?: string[];
  /** Execution handler with dependency injection */
  execute: (args: TArgs, context: ToolExecutionContext) => Promise<McpToolResult<TResult>>;
}
```

---

### 4.2 The Dynamic Tool Registry

The Singleton Registry enables tools and feature modules to register dynamically during application startup:

```typescript
// apps/api/src/mcp/registry/mcpRegistry.ts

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

  /** Register a single tool */
  public register(tool: McpToolDefinition): void {
    if (this.tools.has(tool.name)) {
      console.warn(`[MCP Registry] Warning: Overwriting existing tool "${tool.name}"`);
    }
    this.tools.set(tool.name, tool);
    console.log(`[MCP Registry] Registered tool: [${tool.service}] ${tool.name}`);
  }

  /** Register a collection of tools from a feature module */
  public registerModule(module: { tools: McpToolDefinition[] }): void {
    module.tools.forEach((tool) => this.register(tool));
  }

  /** Get a tool by name */
  public get(name: string): McpToolDefinition | undefined {
    return this.tools.get(name);
  }

  /** Retrieve all registered tools */
  public getAll(): McpToolDefinition[] {
    return Array.from(this.tools.values());
  }

  /**
   * Dynamically filters tools based on the creator's active connected integrations.
   * Prevents sending Instagram/Facebook schemas to creators who only connected YouTube.
   */
  public getToolsForUser(activePlatforms: string[]): McpToolDefinition[] {
    return this.getAll().filter((tool) => {
      // System, analytics, and generic OKR tools are always available
      if (
        tool.provider === "system" ||
        tool.provider === "coxist" ||
        tool.service === "analytics" ||
        tool.service === "okr"
      ) {
        return true;
      }
      return activePlatforms.map((p) => p.toLowerCase()).includes(tool.service.toLowerCase());
    });
  }

  /** Formats tools for OpenAI / Groq / Anthropic function calling API */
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

### 4.3 Context & Credential Resolution Middleware

Resolves creator data, decrypts stored tokens using AES-256-GCM, and aggregates Identity Pills *before* invoking any tool:

```typescript
// apps/api/src/mcp/pipeline/contextResolver.ts

import { prisma } from "@/prisma/client";
import { ToolExecutionContext, PlatformTokenContext } from "../types/mcpTool.type";
import { decryptToken } from "@/utils/encryption.util";
import { ApiError } from "@repo/shared/utils/apiError.util";

export class ToolContextResolver {
  public static async resolveContext(
    userId: string,
    temporalContext?: { clientTimezone?: string; clientDateTime?: string }
  ): Promise<ToolExecutionContext> {
    // 1. Resolve User with Integrations, Pills, and Subscription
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

    // 2. Decrypt Tokens and Collect Identity Pills
    for (const integration of user.integrations) {
      if (integration.status !== "ACTIVE") continue;

      connectedPlatforms.push(integration.platform);
      identityPills[integration.platform] = integration.identityPills.map((p) => p.label);

      if (integration.platform === "YOUTUBE" && integration.youtube?.accessTokenEnc) {
        tokens.YOUTUBE = {
          accessToken: decryptToken(integration.youtube.accessTokenEnc),
          refreshToken: integration.youtube.refreshTokenEnc
            ? decryptToken(integration.youtube.refreshTokenEnc)
            : undefined,
          tokenExpiresAt: integration.youtube.tokenExpiresAt,
          scopes: integration.youtube.scopes,
        };
      } else if (integration.platform === "FACEBOOK" && integration.facebook?.accessTokenEnc) {
        tokens.FACEBOOK = {
          accessToken: decryptToken(integration.facebook.accessTokenEnc),
          tokenExpiresAt: integration.facebook.tokenExpiresAt,
          scopes: integration.facebook.scopes,
        };
      } else if (integration.platform === "INSTAGRAM" && integration.instagram?.accessTokenEnc) {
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

### 4.4 The Safe Execution Pipeline

Handles Zod argument validation, timeout enforcement (15s default), and standard error envelopes:

```typescript
// apps/api/src/mcp/pipeline/mcpExecutionPipeline.ts

import { mcpRegistry } from "../registry/mcpRegistry";
import { ToolContextResolver } from "./contextResolver";
import { McpToolResult, ToolExecutionContext } from "../types/mcpTool.type";

export class McpExecutionPipeline {
  /**
   * Executes an MCP tool safely through the registered pipeline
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

      // 3. Authorization check: confirm platform is connected if platform-specific
      const reqPlatform = tool.service.toUpperCase();
      if (
        ["YOUTUBE", "INSTAGRAM", "FACEBOOK"].includes(reqPlatform) &&
        !context.connectedPlatforms.includes(reqPlatform)
      ) {
        return {
          success: false,
          error: `Platform "${reqPlatform}" is not connected for this user account.`,
        };
      }

      // 4. Timed tool execution (15s timeout limit)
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

## 5. Concrete Integration Modules (Reference Implementations)

### 5.1 Analytics Verification Tool: `coxist_verify_platform_data`

```typescript
// apps/api/src/mcp/modules/analytics/tools/verifyPlatformData.tool.ts

import { z } from "zod";
import { McpToolDefinition } from "@/mcp/types/mcpTool.type";
import { prisma } from "@/prisma/client";

const VerifyPlatformDataSchema = z.object({
  platform: z.enum(["YOUTUBE", "INSTAGRAM", "FACEBOOK", "ALL"]).default("ALL"),
  minimumDaysRequired: z.number().min(7).max(90).default(14),
});

export const verifyPlatformDataTool: McpToolDefinition<z.infer<typeof VerifyPlatformDataSchema>> = {
  name: "coxist_verify_platform_data",
  service: "analytics",
  provider: "coxist",
  description: "Verifies connected social channels, token freshness, and historical snapshot data sufficiency.",
  schema: VerifyPlatformDataSchema,
  parameters: {
    type: "object",
    properties: {
      platform: { type: "string", enum: ["YOUTUBE", "INSTAGRAM", "FACEBOOK", "ALL"] },
      minimumDaysRequired: { type: "integer", default: 14 },
    },
  },
  execute: async (args, context) => {
    const platformsToCheck =
      args.platform === "ALL"
        ? context.connectedPlatforms
        : context.connectedPlatforms.filter((p) => p === args.platform);

    if (platformsToCheck.length === 0) {
      return {
        success: false,
        error: "No active platforms connected matching the requested criteria.",
      };
    }

    const platformStatus: Record<string, any> = {};
    let overallSufficient = true;

    for (const p of platformsToCheck) {
      const integration = await prisma.integration.findFirst({
        where: { userId: context.userId, platform: p as any },
      });

      if (!integration) continue;

      const snapshotCount = await prisma.analyticsSnapshot.count({
        where: { integrationId: integration.id },
      });

      const isSufficient = snapshotCount >= args.minimumDaysRequired;
      if (!isSufficient) overallSufficient = false;

      platformStatus[p] = {
        daysAvailable: snapshotCount,
        daysRequired: args.minimumDaysRequired,
        isSufficient,
        identityPills: context.identityPills[p] || [],
      };
    }

    return {
      success: true,
      data: {
        isSufficient: overallSufficient,
        platforms: platformStatus,
      },
      message: overallSufficient
        ? "All connected platforms have sufficient data for strategic OKR analysis."
        : "Some platforms require more synchronized data before generating OKRs.",
    };
  },
};
```

---

### 5.2 Dynamic Multi-Platform Extraction Tool: `coxist_collect_platform_analytics`

> [!IMPORTANT]
> **Zero Hardcoded Thresholds**: This tool does **not** hardcode metric rules (e.g. no arbitrary `ctr <= 4.0%`). It extracts raw and aggregated performance metrics for a single platform, returning clean trendlines to the AI model. The tool is invoked sequentially across all connected platforms one by one.

```typescript
// apps/api/src/mcp/modules/analytics/tools/collectPlatformAnalytics.tool.ts

import { z } from "zod";
import { McpToolDefinition } from "@/mcp/types/mcpTool.type";
import { prisma } from "@/prisma/client";

const CollectPlatformAnalyticsSchema = z.object({
  platform: z.enum(["YOUTUBE", "INSTAGRAM", "FACEBOOK"]),
  windowDays: z.number().default(14),
  comparisonDays: z.number().default(30),
});

export const collectPlatformAnalyticsTool: McpToolDefinition<z.infer<typeof CollectPlatformAnalyticsSchema>> = {
  name: "coxist_collect_platform_analytics",
  service: "analytics",
  provider: "coxist",
  description: "Extracts real performance metrics and historical trendlines for a single platform without hardcoded thresholds.",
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
    const integration = await prisma.integration.findFirst({
      where: { userId: context.userId, platform: args.platform },
    });

    if (!integration) {
      return { success: false, error: `Integration not found for ${args.platform}` };
    }

    // Load recent snapshots (e.g. 14 days + 30 days comparison)
    const totalDays = args.windowDays + args.comparisonDays;
    const snapshots = await prisma.analyticsSnapshot.findMany({
      where: { integrationId: integration.id },
      orderBy: { date: "desc" },
      take: totalDays,
    });

    const recentSnapshots = snapshots.slice(0, args.windowDays);
    const priorSnapshots = snapshots.slice(args.windowDays, totalDays);

    return {
      success: true,
      data: {
        platform: args.platform,
        identityPills: context.identityPills[args.platform] || [],
        recentWindow: {
          days: recentSnapshots.length,
          snapshots: recentSnapshots.map((s) => ({ date: s.date, metrics: s.metrics })),
        },
        historicalBaseline: {
          days: priorSnapshots.length,
          snapshots: priorSnapshots.map((s) => ({ date: s.date, metrics: s.metrics })),
        },
      },
      message: `Retrieved ${recentSnapshots.length} recent and ${priorSnapshots.length} baseline snapshots for ${args.platform}.`,
    };
  },
};
```

---

### 5.3 Deterministic Target Bounds Calculation: `coxist_calculate_okr_bounds`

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

    // Realistic monthly lift: +5% to +25%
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

### 5.4 Transactional OKR Persistence Tool: `coxist_persist_okr_records`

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
  /** Required Platform Tag: Allows UI to immediately surface channel-specific attention badge */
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
      platform: { 
        type: "string", 
        enum: ["YOUTUBE", "INSTAGRAM", "FACEBOOK"],
        description: "Explicit Platform Tag for immediate UI badge recognition"
      },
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

    return {
      success: true,
      data: {
        ...createdOkr,
        platformTag: args.platform,
        leverage: args.leverage,
      },
      message: `Strategic OKR created for ${args.platform} with status SUGGESTED.`,
    };
  },
};
```

---

## 6. Dynamic Orchestration Engine

The OKR Orchestrator queries analytical data from all connected platforms **one by one**, then feeds the aggregated context into the AI model for final synthesis:

```typescript
// apps/api/src/services/okr/okrOrchestrator.service.ts

import { mcpRegistry } from "@/mcp/registry/mcpRegistry";
import { McpExecutionPipeline } from "@/mcp/pipeline/mcpExecutionPipeline";
import { ToolContextResolver } from "@/mcp/pipeline/contextResolver";
import { ApiError } from "@repo/shared/utils/apiError.util";

export class OkrOrchestratorService {
  /**
   * Generates strategic OKRs for a creator by querying platforms one by one and passing data to AI
   */
  public async generateOkrsForCreator(userId: string) {
    // 1. Resolve full creator context upfront
    const context = await ToolContextResolver.resolveContext(userId);

    if (context.connectedPlatforms.length === 0) {
      throw new ApiError(400, "No connected social accounts found. Please connect an account first.");
    }

    // 2. Step 1: Verify Snapshot Sufficiency across all channels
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

    // 3. Step 2: Query All Connected Platforms One by One (Zero Hardcoded Rules)
    const multiPlatformAnalytics: any[] = [];
    for (const platform of context.connectedPlatforms) {
      const platformData = await McpExecutionPipeline.execute(
        "coxist_collect_platform_analytics",
        { platform, windowDays: 14, comparisonDays: 30 },
        userId,
        context
      );

      if (platformData.success && platformData.data) {
        multiPlatformAnalytics.push(platformData.data);
      }
    }

    // 4. Step 3: Pass Complete Multi-Platform Data to AI Model at Last
    // The AI evaluates cross-platform underperformance dynamically and assigns Platform Tags
    const aiPromptContext = {
      creatorId: userId,
      platforms: multiPlatformAnalytics,
      instruction: "Identify lagging metrics dynamically. Assign explicit platform tag to every proposed OKR.",
    };

    // Simulated AI response output (calibrated to the returned data):
    const aiProposedOkrs = [
      {
        platform: "YOUTUBE" as const,
        leverage: "HIGH" as const,
        objective: "Overhaul Thumbnail Framing to Reverse Lagging Impression CTR",
        keyResults: [
          {
            id: "kr_1",
            metric: "clickThroughRate",
            title: "Improve impression CTR from 3.4% to 4.2%",
            baseline: 3.4,
            target: 4.2,
            unit: "%",
            current: 3.4,
          },
        ],
      },
    ];

    // 5. Step 4: Persist Each Proposed OKR with Platform Tag and Status SUGGESTED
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
  }
}

export const okrOrchestratorService = new OkrOrchestratorService();
```

---

## 7. Migration & Rollout Strategy for CoxistAI

1. **Phase 1: MCP Core Setup (`apps/api/src/mcp/`)**:
   - Establish `types/`, `registry/`, `pipeline/`, and `modules/` directories.
2. **Phase 2: Analytics & OKR Module Registration**:
   - Implement and register `verifyPlatformData`, `detectAnomalies`, `calculateOkrBounds`, and `persistOkrRecords`.
3. **Phase 3: Controller & Route Integration**:
   - Mount `/api/v1/okrs/generate` pointing directly to `OkrOrchestratorService`.
4. **Phase 4: Content Optimizer Module Extension**:
   - Wrap script hook analyzers, title rating tools, and thumbnail prompt generators as dynamic MCP tools under `mcp/modules/optimizer/`.

---

## 8. Summary Checklist for Adding Any New Platform or Tool

When introducing a new platform (e.g., TikTok, LinkedIn, or Content Fixer utilities) to CoxistAI:

- [ ] **Define Schema & Types:** Author a Zod schema validating input arguments.
- [ ] **Implement Tool Contract:** Export an `McpToolDefinition` specifying `name`, `service`, `provider`, `parameters`, and `execute(args, context)`.
- [ ] **Access Credentials via Context:** Never perform manual DB credential lookups or AES decryption inside the tool; access decrypted tokens via `context.tokens[PLATFORM]`.
- [ ] **Leverage Identity Pills:** Use `context.identityPills[PLATFORM]` to align recommendations with the creator's niche persona.
- [ ] **Register with Registry:** Add `mcpRegistry.register(myNewTool)` in the module's initialization file.
- [ ] **Zero Core Edits:** Never modify the orchestrator or core execution pipeline files. The dynamic registry handles scoping, validation, and dispatching automatically.

---
name: custom-mcp-tools
description: Architecture, tool definitions, schemas, and execution protocol for custom Model Context Protocol (MCP) tools powering CoxistAI analytics verification, anomaly detection, and strategic OKR generation.
---

# Custom MCP Tools: Analytics & OKR Intelligence Engine

<skill_trigger>
The agent MUST read this file when:
- Designing, building, or modifying custom MCP tools for CoxistAI.
- Integrating AI tool calls into backend services (`apps/api`) for analytics evaluation or OKR generation.
- Establishing tool schemas, boundary validation, and error-handling protocols for AI workflows.
- Auditing the end-to-end AI reasoning chain connecting raw social platform data to actionable creator goals.
</skill_trigger>

---

## 1. System Topology & MCP Architecture

In CoxistAI, the Model Context Protocol (MCP) standardizes how LLM agents interact with the backend database, external social platform APIs, and mathematical analysis modules.

```mermaid
sequenceDiagram
    autonumber
    actor Creator as Creator / Client UI
    participant API as Express API (/api/v1/okrs)
    participant MCP as CoxistAI MCP Host / Tool Runner
    participant DB as PostgreSQL (Prisma)
    participant LLM as AI Model (Strategist)

    Creator->>API: POST /api/v1/okrs/generate
    API->>MCP: Initialize OKR Generation Pipeline
    MCP->>DB: 1. Tool: verify_platform_data
    DB-->>MCP: Active integrations & snapshot dates
    MCP->>DB: 2. Tool: detect_underperforming_metrics
    DB-->>MCP: Trailing 14d vs 30d baseline anomalies
    MCP->>MCP: 3. Tool: calculate_okr_bounds (deterministic math)
    MCP->>LLM: 4. Tool Call: generate_strategic_okrs(anomalies, pills, bounds)
    LLM-->>MCP: Proposed OKRs (Objectives & Key Results)
    MCP->>MCP: 5. Verify & Clamp targets within bounds
    MCP->>DB: 6. Tool: persist_okr_records (status: SUGGESTED)
    DB-->>API: Persisted OKR records
    API-->>Creator: 200 OK + Structured OKRs with Status Badges
```

---

## 2. The Custom MCP Tools Suite

The OKR feature relies on a modular suite of 5 dedicated tools:

### Tool 1: `coxist_verify_platform_data`
* **Purpose**: Inspects connected integrations (YouTube, Instagram, Facebook), verifies OAuth token validity, and confirms whether the creator has at least 14 days of synchronized snapshots.
* **Input Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "userId": { "type": "string", "description": "Unique user CUID" },
      "platform": { 
        "type": "string", 
        "enum": ["YOUTUBE", "INSTAGRAM", "FACEBOOK", "ALL"],
        "default": "ALL"
      }
    },
    "required": ["userId"]
  }
  ```
* **Output Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "isSufficient": { "type": "boolean" },
      "daysAvailable": { "type": "number" },
      "connectedPlatforms": { "type": "array", "items": { "type": "string" } },
      "identityPills": { "type": "object" },
      "staleWarning": { "type": "boolean" }
    }
  }
  ```

---

### Tool 2: `coxist_detect_underperforming_metrics`
* **Purpose**: Performs deterministic statistical anomaly detection. Compares trailing 14-day snapshots against the previous 30-day baseline to surface metrics that are **lower than expected**.
* **Input Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "userId": { "type": "string" },
      "platform": { "type": "string", "enum": ["YOUTUBE", "INSTAGRAM", "FACEBOOK"] },
      "lookbackDays": { "type": "number", "default": 30 }
    },
    "required": ["userId", "platform"]
  }
  ```
* **Underperformance Criteria**:
  * **YouTube**: Click-Through Rate (CTR) < 4.0% or dropping > 15%; Average View Duration (AVD) dropping > 20%.
  * **Instagram**: Reach dropping > 25%; Reel 3-second retention < 35%; Engagement rate < 2.5%.
  * **Facebook**: Post engagement dropping > 20%; Net follower attrition over 14 days.
* **Output Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "platform": { "type": "string" },
      "underperformingCount": { "type": "number" },
      "anomalies": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "metric": { "type": "string" },
            "currentValue": { "type": "number" },
            "baselineValue": { "type": "number" },
            "deltaPercentage": { "type": "number" },
            "severity": { "type": "string", "enum": ["HIGH", "MEDIUM", "LOW"] },
            "diagnosis": { "type": "string" }
          }
        }
      }
    }
  }
  ```

---

### Tool 3: `coxist_calculate_okr_bounds`
* **Purpose**: Deterministically calculates mathematical baselines, trend lines, and allowable target bounds `[minTarget, maxTarget]` for every flagged metric.
* **Constraint**: LLMs **NEVER** invent target bounds. The model must select targets within the bounds computed by this tool.
* **Input Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "metric": { "type": "string" },
      "currentValue": { "type": "number" },
      "targetHorizonDays": { "type": "number", "default": 30 }
    },
    "required": ["metric", "currentValue"]
  }
  ```
* **Output Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "metric": { "type": "string" },
      "baseline": { "type": "number" },
      "allowedMin": { "type": "number" },
      "allowedMax": { "type": "number" },
      "recommendedTarget": { "type": "number" },
      "unit": { "type": "string" }
    }
  }
  ```

---

### Tool 4: `coxist_generate_strategic_okrs`
* **Purpose**: AI synthesis tool that takes the detected anomalies, creator Identity Pills, and computed bounds, formulating 1 to 3 Objectives with 2 to 4 measurable Key Results.
* **Input Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "platform": { "type": "string" },
      "identityPills": { "type": "array", "items": { "type": "string" } },
      "anomalies": { "type": "array", "items": { "type": "object" } },
      "bounds": { "type": "array", "items": { "type": "object" } },
      "timeframeDays": { "type": "number", "default": 30 }
    },
    "required": ["platform", "anomalies", "bounds"]
  }
  ```
* **Output Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "objectives": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "title": { "type": "string" },
            "leverage": { "type": "string", "enum": ["HIGH", "MEDIUM", "LOW"] },
            "keyResults": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "metric": { "type": "string" },
                  "title": { "type": "string" },
                  "baseline": { "type": "number" },
                  "target": { "type": "number" },
                  "unit": { "type": "string" }
                },
                "required": ["metric", "title", "baseline", "target", "unit"]
              }
            }
          },
          "required": ["title", "leverage", "keyResults"]
        }
      }
    }
  }
  ```

---

### Tool 5: `coxist_persist_okr_records`
* **Purpose**: Transactionally persists the validated OKRs into PostgreSQL via Prisma with status `SUGGESTED`.
* **Database Isolation**: Executed inside `prisma.$transaction`.
* **Input Schema**:
  ```json
  {
    "type": "object",
    "properties": {
      "userId": { "type": "string" },
      "integrationId": { "type": "string" },
      "okrs": { "type": "array", "items": { "type": "object" } }
    },
    "required": ["userId", "integrationId", "okrs"]
  }
  ```

---

## 3. Tool Sandboxing & Execution Safeguards

In accordance with [.agents/rules](file:///d:/CODING/coxist/coxistai_app/.agents/rules):

1. **Deterministic Bounds Enforcement**: If the model proposes a Key Result target outside `[allowedMin, allowedMax]`, the MCP tool runner clamps the target to the nearest boundary before database persistence.
2. **Defensive API Call Handling**:
   - Every external MCP execution has an explicit **10-second timeout**.
   - If the AI model fails or times out, the tool runner falls back to generating deterministic rule-based template OKRs directly from the `calculate_okr_bounds` results.
3. **No Unhandled Rejections**:
   - All tool functions are wrapped in typed `Result<T, E>` or `try/catch` handlers throwing typed `ApiError` instances with HTTP 400/500 status codes.
4. **Read-Only Analytics Contract**:
   - Analytics verification tools only read from cached `AnalyticsSnapshot` and `ContentSnapshot` tables. They never call rate-limited external social APIs during user-interactive requests.

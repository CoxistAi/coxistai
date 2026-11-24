# Executional Workflow & System Rules

This specification defines the operational rules, constraints, and state transitions governing user authentication, channel integration, dashboard visibility, and OKR execution.

---

## 1. Authentication Architecture

- **Primary Identity Provider**: Google OAuth 2.0 (Gmail identity).
- **Session Intent**: Identifies the creator account within CoxistAI and forms the root entity to which all subsequent social platform integrations and subscription tiers attach.

---

## 2. Platform Integration & Identity Governance

### Rule 2.1: Single-Account-Per-Platform Policy
- CoxistAI enforces a strict 1:1 mapping between a creator profile and each supported social platform (YouTube, Instagram, Facebook).
- Connecting a second account under the same platform replaces or updates the existing integration rather than creating a concurrent secondary account.

### Rule 2.2: Identity Pills Enforcement Gate
- **Purpose**: Prevents generic strategy output by recording platform-specific content niches and target audience characteristics.
- **Enforcement Rule**: Following successful OAuth connection, the analytics dashboard for that platform remains gated until the creator completes the required **Identity Pills** on the integration card.
- **Input Channels**:
  - Manual creator input (tag entry).
  - Automated AI suggestion based on past content history.

---

## 3. Dashboard Visibility & Merge Analytics

### Rule 3.1: Dynamic View Resolution
- The dashboard interface only renders navigation elements and tabs for **actively connected** channels with verified Identity Pills.
- Unconnected channels do not occupy tab space, keeping the workspace clutter-free.

### Rule 3.2: Multi-Platform Merge Engine
- **Single View**: Inspect deep-dive metrics (audience retention, watch time, views, follower velocity) for an isolated platform.
- **Merged View**: Normalizes disparate social metrics into comparable growth curves (e.g., cross-platform reach growth rate, relative engagement velocity).

---

## 4. OKR Execution & Badge Lifecycle

### Rule 4.1: Data Threshold Gate
- OKR generation is gated by content volume: the recommendation engine requires sufficient historical data before generating high-leverage tasks, avoiding shallow or misleading advice.

### Rule 4.2: Leverage Classification
Every strategic OKR suggestion is classified by its expected ROI:
- **High Leverage**: Critical interventions directly addressing stagnant or shrinking growth channels.
- **Medium Leverage**: Optimizations that accelerate existing positive trends.
- **Low Leverage**: Incremental hygiene and maintenance tasks.

### Rule 4.3: State Machine & Action Badges
Creators manage the lifecycle of each suggestion through four discrete states:

```mermaid
stateDiagram-v2
    [*] --> Active: System Generated
    Active --> WorkingOn: Creator Accepts
    Active --> OnHold: Postponed
    Active --> Rejected: Dismissed
    WorkingOn --> Active: Reset
    OnHold --> Active: Resumed
    WorkingOn --> [*]: Completed
```

- `Active`: Newly generated strategic recommendation awaiting creator action.
- `Working On`: Creator has prioritized the task and is actively executing it.
- `On Hold`: Creator intends to execute later; temporarily deprioritized.
- `Rejected`: Creator dismissed the recommendation; feedback updates the recommendation heuristics.

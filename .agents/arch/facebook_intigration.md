# Facebook Integration Architecture

This document defines the integration architecture, OAuth authorization, required scopes, and data ingestion for connecting creator Facebook Pages with CoxistAI.

---

## 1. Protocol & Authentication Architecture

Facebook integration operates via **Facebook Login for Business** under the **Meta Graph API (Facebook Pages API)**.

```mermaid
sequenceDiagram
    autonumber
    actor Creator
    participant App as CoxistAI Frontend
    participant API as CoxistAI Backend
    participant Meta as Meta Graph API

    Creator->>App: Click "Connect Facebook"
    App->>API: Request Facebook OAuth URL
    API->>App: Return Facebook Login for Business URL
    App->>Meta: Redirect Creator to Consent Screen
    Creator->>Meta: Grant Page Read-Only Permissions
    Meta->>App: Callback with Short-Lived Code
    App->>API: Forward Code
    API->>Meta: Exchange for Short-Lived User Token
    API->>Meta: Upgrade to 60-Day Long-Lived Token (fb_exchange_token)
    API->>Meta: Fetch Managed Facebook Page Details
    API->>API: Encrypt tokens & persist integration record
    API->>App: Confirmation + prompt for Identity Pills
```

---

## 2. Account Prerequisites

- **Facebook Page Required**: Meta provides analytical APIs exclusively for **Facebook Pages**. Personal Facebook profiles cannot provide analytics or insights data via the Graph API.
- **Admin/Editor Role**: The authenticating user must hold administrative or analytical permissions on the target Page.

---

## 3. Required Permission Scopes

| Scope Name              | Capability              | Description                                                                                  |
| :---------------------- | :---------------------- | :------------------------------------------------------------------------------------------- |
| `pages_show_list`       | Page Enumeration        | Lists the Facebook Pages managed by the creator to allow selection of the target Page.       |
| `pages_read_engagement` | Profile & Post Metadata | Reads Page profile data, follower counts, published posts, and engagement events.            |
| `read_insights`         | Page Analytics          | Reads high-level analytics (page impressions, daily reach, page views, and post engagement). |

---

## 4. Data Ingestion & API Usage

1. **Page Enumeration & Target Selection**:
   - `GET /v21.0/me/accounts?fields=id,name,access_token,tasks`
   - Identifies managed pages and retrieves page-scoped access tokens.
2. **Page Profile & Baseline Metrics**:
   - `GET /v21.0/{page-id}?fields=id,name,category,followers_count,fan_count,picture`
3. **Insights Ingestion**:
   - `GET /v21.0/{page-id}/insights?metric=page_impressions,page_post_engagements,page_views_total&period=day`
   - Ingests aggregated reach, follower growth rate, and audience interaction metrics.

---

## 5. Token Lifecycle & Security

1. **Token Upgrade & Page Tokens**:
   - Short-lived user token is upgraded to a **60-day long-lived access token** via `grant_type=fb_exchange_token`.
   - Generates persistent page access tokens for continuous data synchronization.
2. **Token Encryption**:
   - Tokens are encrypted at rest prior to database persistence.
3. **Automatic Refresh**:
   - Tokens are renewed within their valid window to ensure seamless background data synchronization.

---

## 6. Post-Connection Transition (Identity Pills)

1. Upon successful connection, the Facebook card enters `CONNECTED` status.
2. Creator configures **Identity Pills** (e.g., `Community Discussions`, `Long-form Articles`, `Live Q&A`, `family vlogs`, `cooking tutorials`, `funny humorous entertainment reels`).
3. Completing the Identity Pills unlocks the Facebook Analytics tab on the creator dashboard.

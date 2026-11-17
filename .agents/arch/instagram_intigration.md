# Instagram Integration Architecture

This document defines the integration architecture, OAuth authorization, required scopes, and data ingestion for connecting Instagram Creator/Business accounts with CoxistAI.

---

## 1. Protocol & Authentication Architecture

Instagram integration operates via **Facebook Login for Business** under the **Meta Graph API** ecosystem.

```mermaid
sequenceDiagram
    autonumber
    actor Creator
    participant App as CoxistAI Frontend
    participant API as CoxistAI Backend
    participant Meta as Meta Graph API

    Creator->>App: Click "Connect Instagram"
    App->>API: Request Instagram OAuth URL
    API->>App: Return Facebook Login for Business URL
    App->>Meta: Redirect Creator to Consent Screen
    Creator->>Meta: Grant Instagram Read-Only Permissions
    Meta->>App: Callback with Short-Lived Code
    App->>API: Forward Code
    API->>Meta: Exchange for Short-Lived User Token
    API->>Meta: Upgrade to 60-Day Long-Lived Token (fb_exchange_token)
    API->>Meta: Query Linked Instagram Business Account ID
    API->>Meta: Fetch Profile & Media Metadata
    API->>API: Encrypt tokens & persist integration record
    API->>App: Confirmation + prompt for Identity Pills
```

---

## 2. Account Prerequisites

- **Professional Account Required**: Meta only exposes analytics for **Instagram Business** or **Instagram Creator** accounts. Personal Instagram profiles cannot be connected.
- **Linked Facebook Page**: The Instagram professional account must be linked to a Facebook Page that the creator manages.

---

## 3. Required Permission Scopes

| Scope Name | Capability | Description |
| :--- | :--- | :--- |
| `instagram_basic` | Profile & Media Metadata | Reads account handle, bio, profile image, follower count, and media list (Reels, photos, carousels). |
| `instagram_manage_insights` | Account & Media Insights | Reads analytical metrics (reach, impressions, profile visits, engagement rate, follower demographics). |
| `pages_show_list` | Page Enumeration | Required to discover the Facebook Page linked to the creator's Instagram Business Account ID. |

---

## 4. Data Ingestion & API Usage

1. **Account Discovery Flow**:
   - `GET /v21.0/me/accounts`: Discovers Facebook Pages managed by the creator.
   - `GET /v21.0/{page-id}?fields=instagram_business_account`: Resolves the linked Instagram Business/Creator Account ID.
2. **Account Profile & Baseline Metrics**:
   - `GET /v21.0/{ig-user-id}?fields=id,username,name,profile_picture_url,followers_count,media_count`
3. **Insights & Growth Ingestion**:
   - `GET /v21.0/{ig-user-id}/insights?metric=impressions,reach,profile_views&period=day`
   - Ingests reach velocity, profile clicks, and audience demographic breakdowns.

---

## 5. Token Lifecycle & Security

1. **Token Upgrade**:
   - The short-lived user token is immediately exchanged for a **60-day long-lived access token** via `grant_type=fb_exchange_token`.
2. **Token Encryption**:
   - Tokens are encrypted at rest prior to storage.
3. **Automatic Refresh**:
   - Long-lived tokens can be refreshed automatically within their active 60-day window without re-prompting the creator.

---

## 6. Post-Connection Transition (Identity Pills)

1. Upon successful account linking, the Instagram card enters `CONNECTED` status.
2. Creator must configure **Identity Pills** (e.g., `Short-form Reels`, `Visual Lifestyle`, `Fashion & Styling`).
3. Completing the Identity Pills unlocks the Instagram Analytics view on the creator dashboard.

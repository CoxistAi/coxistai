# YouTube Integration Architecture

This document defines the integration architecture, OAuth 2.0 flow, permission scopes, and data synchronization for connecting creator YouTube channels with CoxistAI.

---

## 1. Protocol & Authentication Architecture

YouTube integration utilizes the **Google OAuth 2.0 Authorization Code Flow** with offline access enabled to retrieve refresh tokens.

```mermaid
sequenceDiagram
    autonumber
    actor Creator
    participant App as CoxistAI Frontend
    participant API as CoxistAI Backend
    participant Google as Google OAuth & APIs

    Creator->>App: Click "Connect YouTube"
    App->>API: Request Auth URL (service=youtube)
    API->>App: Return Google Auth URL + state
    App->>Google: Redirect Creator to Consent Screen
    Creator->>Google: Grant Read-Only YouTube Permissions
    Google->>App: Callback with Authorization Code + state
    App->>API: Forward code + state
    API->>Google: Exchange code for Access & Refresh Tokens
    Google->>API: Return token payload
    API->>Google: Fetch Channel Profile (Data API v3)
    API->>API: Encrypt tokens & persist integration record
    API->>App: Confirmation + prompt for Identity Pills
```

---

## 2. Required OAuth Scopes

All permissions are strictly **read-only**, ensuring CoxistAI cannot modify, upload, or delete videos or channel settings:

| Scope URI | Scope Name | Purpose |
| :--- | :--- | :--- |
| `https://www.googleapis.com/auth/youtube.readonly` | YouTube Data API v3 | Reads channel metadata, titles, descriptions, playlists, and video statistics. |
| `https://www.googleapis.com/auth/yt-analytics.readonly` | YouTube Analytics API | Pulls performance reports (views, watch time, subscriber changes, audience demographics). |
| `https://www.googleapis.com/auth/userinfo.email` | Google Identity | Identifies and validates the authenticating Google account. |
| `https://www.googleapis.com/auth/userinfo.profile` | Google Identity | Retrieves basic display name and avatar for account reference. |

---

## 3. Data Ingestion & API Usage

1. **Channel Profile Ingestion**:
   - **Endpoint**: `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true`
   - **Metrics Extracted**: Channel ID, title, custom URL, description, thumbnail URL, subscriber count, total video count, total view count.
2. **Channel Analytics Ingestion**:
   - **Endpoint**: `https://youtubeanalytics.googleapis.com/v2/reports`
   - **Metrics Extracted**: Daily views, estimated minutes watched, average view duration, subscribers gained/lost, engagement metrics across selected date ranges (e.g., 28 days).

---

## 4. Token Lifecycle & Security

1. **Offline Access**:
   - OAuth request includes `access_type=offline` and `prompt=consent` to guarantee issuance of a refresh token upon initial connection.
2. **Token Encryption**:
   - All access tokens and refresh tokens must be securely encrypted at rest before persistence.
3. **Automatic Refresh**:
   - When the short-lived access token expires (~3600 seconds), the backend uses the refresh token to automatically mint a new access token without requiring re-authentication.

---

## 5. Post-Connection Transition (Identity Pills)

Once the YouTube channel is linked:
1. Integration status updates to `CONNECTED`.
2. Creator is prompted to define channel **Identity Pills** (e.g., `Long-form Video`, `Cooking`, `Documentary Storytelling`).
3. Once Identity Pills are saved, the YouTube Analytics dashboard view is unlocked.

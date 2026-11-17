# Meta API Integration Guidelines

This guide specifies how CoxistAI integrates with both Facebook and Instagram using the **Meta Graph API** via a single unified Meta Developer Application.

---

## 1. Architecture Overview

Both Facebook and Instagram are managed under Meta's developer ecosystem. To access read-only metrics across both networks:
- **Unified Path**: Utilize **Facebook Login for Business**.
- **Facebook Scope**: Handled via the **Facebook Pages API** (Meta Graph API).
- **Instagram Scope**: Handled via the **Instagram Graph API** connected through a managed Facebook Page.

> **Key Note on Personal Profiles**: Meta provides no analytics or insights APIs for personal Facebook profiles or personal Instagram accounts. All integration paths strictly require professional creator/business assets.

---

## 2. API Breakdown by Network

### Facebook Integration (Facebook Pages API)
- Retrieves page profile details, post history, and Page Insights.
- Endpoint family: `graph.facebook.com/v21.0/{page-id}/insights`.

### Instagram Integration (Instagram Graph API)
- Retrieves account profile metadata, published media (Reels, carousels, stories), and media-level/account-level insights.
- Endpoint family: `graph.facebook.com/v21.0/{ig-user-id}/insights`.

---

## 3. Required Permission Scopes

OAuth consent requests only read-only permissions needed for analytical evaluation:

| Platform | Scope Name | Unlocked Capabilities |
| :--- | :--- | :--- |
| **Facebook** | `pages_show_list` | Lists Facebook Pages managed by user; enables discovery of linked Instagram Business/Creator account IDs. |
| **Facebook** | `pages_read_engagement` | Reads Page profile metadata, posts, follower counts, and interaction metrics. |
| **Facebook** | `read_insights` | Retrieves Page-level analytics (reach, impressions, views, engagement rate). |
| **Instagram** | `instagram_basic` | Reads Instagram profile metadata, follower counts, and media assets. |
| **Instagram** | `instagram_manage_insights` | Retrieves Instagram metrics (reach, impressions, profile views, audience demographics like age, gender, geography). |

---

## 4. Operational Requirements & Token Lifecycle

1. **Asset Prerequisites**:
   - Creator must manage an active **Facebook Page**.
   - Creator must have an **Instagram Business or Creator account** linked to that Facebook Page.
2. **Access Tiers**:
   - **Development / Standard Access**: Testing restricted to app administrators, developers, and whitelisted testers.
   - **Production / Advanced Access**: Requires Business Verification and Meta App Review approval for public creator onboarding.
3. **Token Exchange & Expiration**:
   - Initial OAuth exchange yields a short-lived user access token (valid ~1-2 hours).
   - Backend exchanges this for a **60-day long-lived access token** via `fb_exchange_token`.
   - Access tokens must be encrypted at rest and refreshed periodically before the 60-day window expires.

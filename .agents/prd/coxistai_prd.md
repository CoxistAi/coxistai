CoxistAi: Product Requirements Document (v1)
Draft v1 · 9 November 2026 · Audience: founder, designers and coding agents

1. Overview
   CoxistAi v1 is a paid cross-platform monitoring dashboard for creators, with two simple AI features: OKR suggestions and a weekly plain-language performance summary. Users connect YouTube, Instagram and Facebook, then see views, impressions, follower growth, reach, engagement and top content in one place.
   Problem. Creators who post on several platforms juggle separate dashboards, and none of them says what to aim for next.
   USP. One view across platforms, plus goals (OKRs) and summaries that reflect what each platform is for to that creator, through optional identity pills.
   Staged plan. v1 ships monitoring only. The AI Content Strategist (content discovery, plus title, thumbnail and strategy recommendations), the content fixer (hook, script, title, tags and thumbnail feedback) and the work on their risks come in the next version stage (section 14).
2. Scope
   In scope for v1
   • Platforms: YouTube, Instagram, Facebook, built in that order
   • Monitoring dashboard: views and impressions, follower or subscriber growth over time, reach and engagement (likes, comments, shares), top-performing content per platform
   • AI: OKR suggestions and a weekly plain-language performance summary
   • Identity pills per connected platform (optional)
   • Paid access with a free trial
   Out of scope for v1 (next version stage and later)
   • The content fixer: video upload, transcript, keyframes, and hook, script, title, tag and thumbnail feedback
   • Suggested KPIs and off-track alerts
   • Snapchat (as far as we know it has no suitable open analytics API for regular creators)
   • Analysing already-published posts
   • Publishing to platforms from CoxistAi
   • Content discovery and the AI Content Strategist (title, thumbnail and strategy recommendations drawn from researched top-performing videos)
3. Users
   Primary: multi-platform solo creators and small teams whose niche differs by platform.
   Secondary: agencies and enterprise teams managing several creators (higher usage cap).
4. Core flows
   4.1 Onboarding and trial
5. Sign up and start the free trial.
6. Connect a platform through OAuth (read-only permissions).
7. Optionally set identity pills for that platform. The app suggests pills from the user's recent content.
8. Land on the dashboard. Each connected platform gets its own tab, plus a combined view.
   When the trial ends, the dashboard locks until the user subscribes. Connected accounts and stored data are kept for 30 days (default, section 17), then deleted.
   4.2 Weekly use
9. Open the dashboard and compare platforms for a chosen period.
10. Review the suggested OKRs: objectives and key results per platform, based on past performance and on pills if set.
11. Accept, edit or dismiss each suggested OKR.
12. Read the weekly summary in the app. Email delivery is not in v1.
    4.3 Disconnect
    The user disconnects a platform. The token is revoked and deleted. Syncing stops and that platform's tab is hidden until it is reconnected.
13. Functional requirements
    5.1 Auth and integrations
    • F1. Email sign-up and login through Next.js auth routes. The Express API accepts only verified session tokens.
    • F2. OAuth connect for YouTube (Google) and Meta (Instagram and Facebook), requesting read-only permissions only.
    • F3. Access and refresh tokens are encrypted at rest and refreshed automatically. If refresh fails, mark the integration as needs_reauth and prompt the user.
    • F4. One integration per platform per user.
    • F5. Instagram integration works with professional (Business or Creator) accounts as far as we know. Show a clear message for personal accounts. Verify against Meta's current docs at build time.
    5.2 Monitoring dashboard
    • F6. Per-platform tab showing views and impressions, follower or subscriber growth over time, reach and engagement (likes, comments, shares), and top-performing content ranked by a chosen metric.
    • F7. Combined comparison view across connected platforms for the same period, with selectable date ranges (assumed: 7, 28 and 90 days).
    • F8. Metric definitions differ between platforms. Labels must say what each number means on that platform.
    • F9. Data is synced by a scheduled job plus a rate-limited manual refresh, and cached in the database. The dashboard never calls platform APIs directly.
    • F10. If a platform does not expose a metric, show it as unavailable. Never estimate it.
    5.3 Identity pills (optional in v1)
    • F11. Optional per integration. OKRs and summaries work without pills but stay generic until pills are set.
    • F12. Creation methods: suggested presets, free-text custom pills, and AI suggestions.
    • F13. AI suggestions come from scanning existing content text: YouTube title and description, Instagram caption, Facebook post message. The AI only suggests. Nothing is saved until the user confirms.
    • F14. Validation: 1 to 5 pills per integration (assumption, configurable), 2 to 40 characters, normalised to lowercase. Reject root niches such as digital creator, artist, content creator and influencer (configurable blocklist).
    • F15. Pills are editable at any time. Changes apply to future OKRs and summaries only.
    • F16. Pills are per platform and can differ. Example: YouTube has storytelling, cooking, family and kids. Instagram has lifestyle, styling, family growth tips.
    5.4 AI features
    OKR suggestions
    • F17. For each connected platform, suggest 1 to 3 objectives, each with 2 to 4 measurable key results, based on that platform's past performance and its pills if set.
    • F18. Every key result has a baseline, a target and a deadline, and is measurable from data the dashboard already holds.
    • F19. Targets come from the recent trend, not from invention. Code computes the baseline and the allowed range. The model only proposes within it.
    • F20. The user can accept, edit or dismiss each OKR. Accepted OKRs are saved and listed on the platform's tab. Progress tracking and off-track alerts are not in v1.
    Weekly summary
    • F21. Once a week, generate a plain-language summary per user covering each platform: what changed, the best-performing content, and one thing to watch.
    • F22. Summaries use only synced data. If data is missing or stale, the summary says so.
    • F23. The AI gives guidance only. It never promises views, reach or revenue.
    5.5 Plans and trial
    Stage
    Access
    Notes
    Free trial
    Full access to the dashboard and both AI features
    14 days (default, configurable)
    Paid
    Same access after trial
    Monthly or yearly plan, price set before launch
    • F24. The paywall is enforced on the server. When the trial ends without payment, dashboard and AI endpoints return a locked response.
    • F25. Trial length, plan names and prices live in config, not in code.
    • F26. AI generation has per-user rate limits (for example, OKR regeneration) to control cost.
    • F27. Pay-per-analysis, a monthly submission cap and an enterprise tier at about 3x were decided for the content fixer and move to the next version stage (section 14).
14. AI feature design (v1)
    Both AI features run in the background worker, on cached data only.
    Weekly summary job
15. For each active subscriber, load the last 7 days and the 7 days before from the analytics and content snapshots.
16. Compute the changes and rankings in code.
17. Send those numbers, the top content and the platform's pills (if set) to the model, and ask for a short plain-language summary.
18. Validate the output against a schema and store it.
    OKR generation
19. Triggered by the user, and once when a platform has enough data.
20. Load 28 to 90 days of snapshots. Compute the baseline, the trend and an allowed target range in code.
21. The model proposes objectives and key results, using the pills for context.
22. Code checks every target against the allowed range and rejects any outside it.
    Principles
    • Numbers are computed in code. The model writes the language and proposes targets inside computed bounds.
    • Every number in an output must trace to a stored snapshot.
    • Every AI call has a timeout, a retry policy and schema validation.
    • Accounts with under 14 days of data get a 'need more data' message, not invented goals.
    • If the last sync is stale, say so in the output.
23. Data model
    Changes from the draft schema
    • integrations.media_service was marked unique globally. It is now unique per user and platform together.
    • oauth_tokens duplicated integrations. Tokens now live on the integration, encrypted.
    • identity_pills links to an integration, because pills are per platform.
    • ai_guide and the usage ledger are not needed in v1. They return with the content fixer.
    • Added analytics_snapshots and content_snapshots so the dashboard reads cached data, plus okrs and weekly_summaries for the AI features.
    • subscription gains trial fields.
    enum Platform { YOUTUBE INSTAGRAM FACEBOOK }
    enum IntegrationStatus { ACTIVE NEEDS_REAUTH REVOKED }
    enum PillSource { PRESET CUSTOM AI_SUGGESTED }
    enum OkrStatus { SUGGESTED ACCEPTED DISMISSED }
    enum PlanType { TRIAL MONTHLY YEARLY }
    enum SubscriptionStatus { TRIALING ACTIVE PAST_DUE CANCELED EXPIRED }

model User {
id String @id @default(cuid())
username String
email String @unique
createdAt DateTime @default(now())
}

model Integration {
id String @id @default(cuid())
userId String
platform Platform
accountId String
accessTokenEnc String
refreshTokenEnc String?
scopes String[]
tokenExpiresAt DateTime?
lastSyncedAt DateTime?
status IntegrationStatus @default(ACTIVE)
@@unique([userId, platform])
}

model IdentityPill {
id String @id @default(cuid())
integrationId String
label String
source PillSource
createdAt DateTime @default(now())
@@unique([integrationId, label])
}

model AnalyticsSnapshot {
id String @id @default(cuid())
integrationId String
date DateTime
metrics Json
@@unique([integrationId, date])
}

model ContentSnapshot {
id String @id @default(cuid())
integrationId String
externalId String
title String?
publishedAt DateTime?
metrics Json
syncedAt DateTime
@@unique([integrationId, externalId])
}

model Okr {
id String @id @default(cuid())
userId String
integrationId String
objective String
keyResults Json
status OkrStatus @default(SUGGESTED)
periodStart DateTime
periodEnd DateTime
createdAt DateTime @default(now())
}

model WeeklySummary {
id String @id @default(cuid())
userId String
weekStart DateTime
content Json
createdAt DateTime @default(now())
@@unique([userId, weekStart])
}

model Subscription {
id String @id @default(cuid())
userId String
planType PlanType @default(TRIAL)
status SubscriptionStatus @default(TRIALING)
trialEndsAt DateTime?
currentPeriodEnd DateTime?
providerCustomerId String?
} 8. Architecture and tech stack
• Monorepo: Turborepo, TypeScript (strict).
• Frontend: Next.js, plus basic API routes for auth only.
• Backend: Express API service.
• ORM and database: Prisma, Postgres on Supabase.
• Background jobs: a job queue and worker process for analytics sync, weekly summaries and OKR generation. Default: a Postgres-based queue, to keep infrastructure on Supabase.
• No file uploads in v1. Storage for uploads returns with the content fixer.
Suggested layout
• apps/web: Next.js app
• apps/api: Express API
• apps/worker: queue consumer for sync and AI jobs
• packages/db: Prisma schema and client
• packages/shared: types, validation schemas, plan config, pill blocklist
• packages/ai: prompts and output schemas 9. Integration notes
• YouTube: Google Cloud project with the YouTube Data API v3 and the YouTube Analytics API, both already enabled. Read-only scopes. Sensitive scopes need Google's OAuth verification, so start early.
• Instagram and Facebook: one Meta developer app covers both. Build order is YouTube first, then Instagram, then Facebook. Needs the right permissions, app review and business verification where required. Instagram expects professional accounts.
• Exact scopes, permissions and quotas change. Agents must check the official docs before implementing and record the chosen scopes in the decision log. 10. Non-functional requirements
• Security: tokens encrypted at rest, never logged, never sent to the browser. Read-only scopes.
• Privacy: store only metrics and public content metadata. Users can disconnect a platform and delete their account. A privacy policy and platform data-use disclosures are needed before launch.
• Performance: the dashboard reads cached data only. Starting target (assumption): main views load in under 2 seconds.
• Cost control: AI runs only for the weekly summary and on-demand OKR generation, with per-user rate limits.
• Reliability: sync failures are retried with backoff and shown in the UI as stale data, not as zeros.
• Observability: structured logs, error tracking, and a sync-status record per integration. 11. API surface (draft)
• POST /integrations/:platform/connect and DELETE /integrations/:platform
• GET /dashboard?range=&platforms= for the combined view
• GET /integrations/:platform/analytics?range=
• GET /integrations/:platform/top-content?metric=&range=
• GET /integrations/:platform/pills/suggestions and PUT /integrations/:platform/pills
• POST /okrs/generate, GET /okrs, PATCH /okrs/:id (accept, edit or dismiss)
• GET /summaries/latest and GET /summaries
• GET /billing/status and POST /billing/checkout (provider decided before M6)
Every route validates input with a shared schema. Gates (auth, subscription status) run in middleware. 12. Guide for coding agents
Source of truth. This PRD and its decision log. If the code, the PRD and a request conflict, stop and ask the user. Do not guess.
Rules
• TypeScript strict mode. No any. Validate all external input with the shared schemas.
• Prisma is used only through packages/db.
• The paywall (subscription status) is enforced on the server in middleware, never only in the UI.
• Trial length, plan config, pill rules and rate limits come from config in packages/shared.
• Never log or expose tokens or API keys.
• The dashboard and AI jobs read only from cached snapshots. Platform APIs are called only by the sync job.
• Compute every number in code. The model writes language and proposes targets only inside computed bounds. Reject output that fails the schema.
• Prompts live in packages/ai as versioned files, not inline strings.
• Stay inside v1 scope. Anything in the out-of-scope list needs the user's approval first.
• Check official platform docs before using any platform API. Do not rely on memory for scopes or quotas.
Ask the user before
• Adding a paid service or a dependency with ongoing cost
• Changing the schema after a migration has shipped
• Requesting new OAuth scopes or permissions
• Changing plan structure, prices, trial length or pill rules
Definition of done for any task
• Type check and lint pass
• Tests cover the paywall, pill validation, OKR target checks, snapshot-to-metric calculations and summary parsing with fixture data
• No secrets in code or logs
• The decision log is updated if a choice was made
• A short note explains what changed and what was not done 13. Build order

1. M0: monorepo, auth, database, CI
2. M1: YouTube connect, sync and dashboard, built first. The YouTube Data API v3 and YouTube Analytics API are already enabled in the Google Cloud project. Start Google OAuth verification now.
3. M2: Instagram connect, sync and dashboard, built second. Start Meta app review now, covering the Instagram and Facebook permissions together.
4. M3: Facebook connect, sync and dashboard (built last), then the combined comparison view and top content across all three platforms
5. M4: optional identity pills, including AI suggestions
6. M5: OKR suggestions and the weekly summary
7. M6: trial, paywall and billing
8. M7: hardening, privacy pages, launch checks
9. Next version (v2): AI Content Strategist and content fixer
   These decisions are kept for the next version stage and are not v1 requirements.
   • Users upload an unpublished video, short-form or long-form. Published-post analysis stays out.
   • Analysis uses the transcript plus sampled keyframes, with word-level timestamps.
   • The report covers hook (verbal and visual), script depth, title, meta tags and thumbnail, with evidence for every finding.
   • Uploaded videos are deleted after analysis.
   • Pricing ideas: pay-per-analysis priced high, a monthly cap of about 15 submissions, and an enterprise tier at about 3x.
   • Identity pills become required for the fixer, because its advice depends on them.
   • Risks to solve first: AI cost per analysis, long-form upload reliability, and platform approvals for any added permissions.
   • Open: the hook's 'highest potential time frame' is read as the strongest existing moment that could open the video. Confirm before building.
   14.1 AI Content Strategist
   The AI Content Strategist researches what already works, then recommends. It builds on the content fixer above and on the discovery API in 14.2. It analyses successful title structures, topic patterns, thumbnail styles and content approaches, and recommends:
   • Optimized video titles
   • Thumbnail concepts and text
   • Thumbnail image-generation prompts
   • Content strategy and creative directions
   Every recommendation names the discovered videos that informed it. The strategist draws on patterns and never copies a title or thumbnail verbatim.
   14.2 Content discovery API
   GET /api/content/discover finds and ranks high-performing YouTube videos from the user's preferences. It uses public YouTube data, so it needs an API key and no user OAuth. The ranked list is the research context for the strategist.
   Query parameters
   • Niche or category
   • Topic or keywords
   • Target audience or region
   • Language
   • Content type (Shorts or long-form)
   • Time range (recent or historical)
   Workflow
10. Accept the preferences from the frontend and validate them with a shared schema.
11. Normalise them into a cache key. If a fresh result exists, return it and skip the YouTube calls.
12. Call YouTube Data API search.list to find candidates, initially sorted by view count.
13. Call videos.list in batches to get metadata and statistics.
14. Rank the videos, store them, and return the ranked list.
    Ranking signals
    • Total views
    • Views per day
    • Engagement rate (likes and comments relative to views, where available)
    • Channel subscriber count (where available)
    • Content recency
    • Relevance to the preferences, measured by embedding similarity
    • Suggested addition: views relative to channel subscribers, to spot videos that beat their channel's usual reach
    The score is a weighted combination, and the weights live in config. A hidden or missing metric counts as unavailable, never as zero.
    Response fields
    Video ID and URL, title, description, thumbnail URL, channel name, view count, like count (if available), comment count, published date, and performance rank and score.
    Shorts versus long-form. As far as we know, search results carry no reliable Shorts flag, so classify by duration from videos.list. The Shorts length limit has changed over time, so keep the threshold in config and verify it when building.
    Storage and caching
    • PostgreSQL stores discovered videos and their metadata.
    • pgvector stores embeddings for titles, descriptions and content patterns, used for relevance ranking and for finding similar successful patterns.
    • Query results are cached with a configurable lifetime (suggested default: 24 hours).
    • A daily quota budget counter guards the YouTube calls. When the budget runs out, serve cached results with a notice instead of failing.
    • Draft tables: discovered_videos (video ID unique, title, description, thumbnail URL, channel ID and name, channel subscribers, published date, duration, view, like and comment counts, fetched time, embedding) and discovery_queries (cache key unique, parameters, result video IDs, fetched and expiry times). The embedding column needs Prisma's Unsupported type, with raw SQL for similarity queries.
    Limits that must be stated to users and agents
    Public YouTube metrics are performance indicators, not actual CTR or retention data. Those need authorized YouTube Analytics access, which exists only for channels the user connects. The strategist must label its findings as public performance signals and never claim CTR or retention results from discovery data.
    Risks and decisions for this stage
    • search.list is, as far as we know, the most quota-expensive YouTube call, so caching and the quota budget are required, not optional.
    • As far as we know, YouTube's API terms limit how long API data can be stored without refreshing. Check the current policy before settling the cache and storage design.
    • Decide before building: the embedding model, the ranking weights, the cache lifetime and the daily quota budget.
    • Discovery covers YouTube only. Instagram and Facebook have no comparable public search API.
15. Success metrics
    • Trial activation: share of signups who connect at least one platform
    • Trial to paid conversion
    • Weekly active use of the dashboard
    • OKRs accepted per active user
    • Weekly summary helpfulness rating
    • Sync reliability: share of integrations synced successfully in the last 24 hours
    • AI cost per user per month
16. Risks
    • Platform approvals and limits. Google and Meta review can take weeks. Mitigation: start in M1 and M2.
    • Instagram account types. Personal accounts may not connect. Mitigation: clear onboarding message.
    • Metrics are not identical across platforms. Mitigation: platform-specific labels and unavailable states, never estimates.
    • Value versus native analytics. Users can see each platform's numbers for free. Mitigation: the paid value is one combined view plus OKRs and summaries, so these must feel clearly useful during the trial.
    • Wrong or invented numbers from the AI. Mitigation: numbers computed in code, schema validation, traceable outputs.
    • Thin data for new accounts. Mitigation: 'need more data' state instead of invented goals.
    • Token security. Mitigation: encryption at rest, read-only scopes, revoke on disconnect.
17. Defaults and remaining decisions
    These were open when the PRD was drafted. Each now has a default so the build can start. Change any of them in this doc and the agents follow the new value. Only the AI provider and the payment provider need a real decision, before their milestone.
    Topic
    Default for v1
    Decide by
    Free trial
    14 days. When it ends without payment, the dashboard locks. Connected accounts and stored data are kept 30 days, then deleted.
    M6
    Plans
    One paid plan, billed monthly or yearly (yearly discounted). Price set before launch.
    M6
    Data sync
    Daily scheduled sync per integration, plus a manual refresh limited to a few per day.
    M1
    Platform metrics
    Whatever each API exposes. Anything missing shows as unavailable. Verify while building each platform (M1 to M3).
    M2
    Weekly summary
    In-app only. Email delivery comes later.
    M5
    OKRs
    Monthly period, 1 to 3 objectives per platform.
    M5
    Job queue
    Postgres-based queue, to keep infrastructure on Supabase.
    M0
    After disconnect or account deletion
    Tokens are deleted at once. Synced metrics are kept 30 days after a disconnect and deleted at once on account deletion.
    M2
    AI provider
    One provider behind an interface in packages/ai so it can be swapped. Pick before M5.
    M5
    Payment provider
    Behind an interface. Pick before M6.
    M6
18. Decision log
    Date
    Decision
    2026-11-09
    v1 platforms: YouTube, Instagram, Facebook. Snapchat later.
    2026-11-09
    Content fixer decisions (upload-only, short and long-form, transcript plus keyframes, diagnosis scope, videos deleted after analysis, pay-per-analysis with a monthly cap and enterprise at about 3x) are kept for the next version stage.
    2026-11-09
    Identity pills: presets, free text and AI suggestions from existing content text.
    2026-11-10
    v1 re-scoped: the monitoring dashboard is the sole feature, with simple AI features. The content fixer and the work on its risks move to the next version stage.
    2026-11-10
    v1 is fully paid with a free trial. This replaces free monitoring with a paid AI tier.
    2026-11-10
    v1 AI features: OKR suggestions (using pills and past performance) and a weekly plain-language summary. KPI suggestions and off-track alerts are later.
    2026-11-10
    Identity pills are optional in v1.
    2026-11-10
    Dashboard shows views and impressions, follower growth, reach and engagement, and top content per platform.
    2026-11-10
    Final v1 PRD issued. Questions you had not answered now have stated defaults (section 17), each changeable.
    2026-11-10
    Content discovery API (YouTube, ranked, cached, pgvector) is part of the AI Content Strategist and comes after v1. v1 stays monitoring-first.
    2026-11-11
    Build order is YouTube first, then Instagram, then Facebook. YouTube Data API v3 and YouTube Analytics API are enabled in the Google Cloud project.

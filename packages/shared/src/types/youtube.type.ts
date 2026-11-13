export type PlatformType = "YOUTUBE" | "INSTAGRAM" | "FACEBOOK";

export type IntegrationStatusType = "ACTIVE" | "NEEDS_REAUTH" | "REVOKED";

export interface YouTubeChannelProfile {
  channelId: string;
  title: string;
  customUrl?: string | null | undefined;
  description?: string | null | undefined;
  thumbnailUrl?: string | null | undefined;
  subscriberCount?: number | null | undefined;
  videoCount?: number | null | undefined;
  viewCount?: number | null | undefined;
}

export interface GoogleAuthUrlResponse {
  authUrl: string;
  state: string;
}

export interface GoogleCallbackPayload {
  code: string;
  state?: string | null | undefined;
  redirectUri?: string | null | undefined;
}

export interface YouTubeIntegrationResponse {
  integrationId: string;
  platform: PlatformType;
  status: IntegrationStatusType;
  channel: YouTubeChannelProfile;
  scopes: string[];
  lastSyncedAt?: string | null | undefined;
}


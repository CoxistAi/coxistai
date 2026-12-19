import { envConfig } from "@/config/env.config";
import { encryptToken } from "@/utils/encryption.util";
import {
  createSignedOAuthState,
  verifySignedOAuthState,
} from "@/utils/oauthState.util";
import { userRepository } from "@/repositories/user/user.repository";
import { youtubeRepository } from "@/repositories/youtube/youtube.repository";
import { ApiError } from "@repo/shared/utils/apiError.util";
import type {
  GoogleAuthUrlResponse,
  YouTubeChannelProfile,
  YouTubeIntegrationResponse,
} from "@repo/shared/types/youtube.type";

const YOUTUBE_SCOPES = [
  "https://www.googleapis.com/auth/youtube.readonly",
  "https://www.googleapis.com/auth/yt-analytics.readonly",
  "https://www.googleapis.com/auth/userinfo.email",
  "https://www.googleapis.com/auth/userinfo.profile",
];

export class YouTubeService {
  /**
   * Resolve scope set based on requested service/state.
   */
  resolveScopes(service?: string): string[] {
    const s = service?.trim().toLowerCase();
    if (s === "youtube") {
      return YOUTUBE_SCOPES;
    }
    // Base Google identity scopes if generic
    return [
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
    ];
  }

  /**
   * Generate the Google OAuth authorization URL with service-aware scopes and state.
   * Accepts service=youtube or state=youtube to guarantee YouTube consent screen.
   */
  getGoogleAuthUrl(params: {
    redirectUri?: string | undefined;
    state?: string | undefined;
    service?: string | undefined;
    userId?: string | undefined;
  }): GoogleAuthUrlResponse {
    const { redirectUri, state, service, userId } = params;
    const finalRedirectUri = redirectUri || envConfig.GCP_REDIRECT_URI;

    const normalizedService =
      service?.trim().toLowerCase() === "google" ? "google" : "youtube";

    const scopes = this.resolveScopes(normalizedService);

    // Sign state with HMAC-SHA256 + nonce + expiry to prevent CSRF/account-linking tampering
    const finalState = createSignedOAuthState({
      service: normalizedService,
      userId: userId ?? null,
      customState: state,
    });

    const queryParams = new URLSearchParams({
      client_id: envConfig.GCP_CLIENT_ID,
      redirect_uri: finalRedirectUri,
      response_type: "code",
      scope: scopes.join(" "),
      access_type: "offline",
      prompt: "consent",
      state: finalState,
      include_granted_scopes: "true",
    });

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${queryParams.toString()}`;

    return {
      authUrl,
      state: finalState,
      service: normalizedService,
      scopes,
    };
  }

  /**
   * Exchange Google authorization code for tokens, fetch channel profile, and save encrypted tokens.
   */
  async exchangeCodeAndSaveIntegration(params: {
    code: string;
    redirectUri?: string | undefined;
    userId?: string | undefined;
    service?: string | undefined;
    state?: string | undefined;
  }): Promise<YouTubeIntegrationResponse> {
    const { code, redirectUri } = params;
    const finalRedirectUri = redirectUri || envConfig.GCP_REDIRECT_URI;

    // Verify HMAC-signed state if supplied to extract userId safely
    let resolvedUserId = params.userId;

    if (params.state) {
      const verified = verifySignedOAuthState(params.state);
      if (!verified) {
        throw new ApiError(400, "Invalid or expired OAuth state parameter");
      }
      if (verified.userId && !resolvedUserId) {
        resolvedUserId = verified.userId;
      }
    }

    // 1. Exchange authorization code with Google Token endpoint
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        code,
        client_id: envConfig.GCP_CLIENT_ID,
        client_secret: envConfig.GCP_CLIENT_SECRET,
        redirect_uri: finalRedirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResponse.ok) {
      const errorData = (await tokenResponse.json().catch(() => ({}))) as Record<
        string,
        any
      >;
      throw new ApiError(
        400,
        `Google token exchange failed: ${errorData.error_description || errorData.error || tokenResponse.statusText}`,
        [errorData],
      );
    }

    const tokenData = (await tokenResponse.json()) as {
      access_token: string;
      refresh_token?: string;
      expires_in: number;
      scope: string;
      token_type: string;
    };

    // 2. Fetch the connected YouTube Channel info
    const channelProfile = await this.fetchYouTubeChannelProfile(tokenData.access_token);

    // 3. Resolve & verify user (use validated userId or default development mock user)
    let user;
    if (resolvedUserId) {
      user = await userRepository.findById(resolvedUserId);
      if (!user) {
        throw new ApiError(404, `User not found with id: ${resolvedUserId}`);
      }
    } else {
      user = await userRepository.getOrCreateDefaultUser();
    }

    // 4. Encrypt sensitive tokens
    const accessTokenEnc = encryptToken(tokenData.access_token);
    const refreshTokenEnc = tokenData.refresh_token
      ? encryptToken(tokenData.refresh_token)
      : null;

    const expiresInSeconds =
      typeof tokenData.expires_in === "number" && tokenData.expires_in > 0
        ? tokenData.expires_in
        : 3600;
    const tokenExpiresAt = new Date(Date.now() + expiresInSeconds * 1000);
    const grantedScopes =
      typeof tokenData.scope === "string" && tokenData.scope.trim()
        ? tokenData.scope.trim().split(/\s+/)
        : [];

    // 5. Persist into the database via Repository
    const { integration } = await youtubeRepository.upsertYouTubeIntegration({
      userId: user.id,
      channelUserId: channelProfile.channelId,
      accessTokenEnc,
      refreshTokenEnc,
      scopes: grantedScopes,
      tokenExpiresAt,
    });

    return {
      integrationId: integration.id,
      platform: "YOUTUBE",
      status: integration.status as any,
      channel: channelProfile,
      scopes: grantedScopes,
      lastSyncedAt: integration.lastSyncedAt?.toISOString(),
    };
  }

  /**
   * Fetch connected YouTube Channel details using YouTube Data API v3.
   */
  async fetchYouTubeChannelProfile(accessToken: string): Promise<YouTubeChannelProfile> {
    const url = "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true";
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as Record<string, any>;
      throw new ApiError(
        res.status,
        `Failed to fetch YouTube channel profile: ${err.error?.message || res.statusText}`,
      );
    }

    const data = (await res.json()) as { items?: any[] };
    const channel = data.items?.[0];

    if (!channel) {
      // User may have authenticated with a Google account that has no YouTube channel created yet
      return {
        channelId: "unknown",
        title: "Personal Google Account (No YouTube Channel)",
      };
    }

    return {
      channelId: channel.id,
      title: channel.snippet?.title || "YouTube Channel",
      customUrl: channel.snippet?.customUrl ?? null,
      description: channel.snippet?.description ?? null,
      thumbnailUrl:
        channel.snippet?.thumbnails?.medium?.url ||
        channel.snippet?.thumbnails?.default?.url ||
        null,
      subscriberCount: channel.statistics?.subscriberCount
        ? Number(channel.statistics.subscriberCount)
        : null,
      videoCount: channel.statistics?.videoCount
        ? Number(channel.statistics.videoCount)
        : null,
      viewCount: channel.statistics?.viewCount
        ? Number(channel.statistics.viewCount)
        : null,
    };
  }

  /**
   * Get active YouTube integration status for a user.
   */
  async getStatus(userId?: string | undefined) {
    const user = userId
      ? { id: userId }
      : await userRepository.getOrCreateDefaultUser();

    const integration = await youtubeRepository.findYouTubeIntegration(user.id);
    if (!integration) {
      return {
        connected: false,
        platform: "YOUTUBE",
        status: "NOT_CONNECTED",
      };
    }

    return {
      connected: integration.status === "ACTIVE",
      platform: "YOUTUBE",
      status: integration.status,
      lastSyncedAt: integration.lastSyncedAt?.toISOString(),
      channelUserId: integration.youtube?.channelUserId,
      scopes: integration.youtube?.scopes || [],
    };
  }
}

export const youtubeService = new YouTubeService();

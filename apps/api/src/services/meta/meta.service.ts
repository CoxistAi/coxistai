import { envConfig } from "@/config/env.config";
import { encryptToken } from "@/utils/encryption.util";
import {
  createSignedOAuthState,
  verifySignedOAuthState,
} from "@/utils/oauthState.util";
import { userRepository } from "@/repositories/user/user.repository";
import { metaRepository } from "@/repositories/meta/meta.repository";
import { ApiError } from "@repo/shared/utils/apiError.util";
import type {
  MetaAuthUrlResponse,
  MetaIntegrationResponse,
  MetaServiceType,
  FacebookPageProfile,
  InstagramAccountProfile,
} from "@repo/shared/types/meta.type";

const FACEBOOK_SCOPES = [
  "pages_show_list",
  "pages_read_engagement",
  "read_insights",
];

const INSTAGRAM_SCOPES = [
  "instagram_basic",
  "instagram_manage_insights",
  "pages_show_list",
];

const ALL_META_SCOPES = [
  "pages_show_list",
  "pages_read_engagement",
  "read_insights",
  "instagram_basic",
  "instagram_manage_insights",
];

export class MetaService {
  /**
   * Resolve permission scopes based on requested service.
   */
  resolveScopes(service?: string): string[] {
    const s = service?.trim().toLowerCase();
    if (s === "instagram") {
      return INSTAGRAM_SCOPES;
    }
    if (s === "facebook") {
      return FACEBOOK_SCOPES;
    }
    return ALL_META_SCOPES;
  }

  /**
   * Generate Meta OAuth authorization URL with service-aware scopes and state.
   */
  getMetaAuthUrl(params: {
    redirectUri?: string | undefined;
    state?: string | undefined;
    service?: string | undefined;
    userId?: string | undefined;
  }): MetaAuthUrlResponse {
    const { redirectUri, state, service, userId } = params;
    const appId = envConfig.META_APP_ID;

    if (!appId) {
      throw new ApiError(500, "Meta APP_ID is not configured in server environment");
    }

    const finalRedirectUri = redirectUri || envConfig.META_REDIRECT_URI;
    const normalizedService: MetaServiceType =
      service?.toLowerCase() === "instagram" ? "instagram" : "facebook";

    const scopes = this.resolveScopes(normalizedService);

    // Sign state with HMAC-SHA256 + nonce + expiry to prevent CSRF/account-linking tampering
    const finalState = createSignedOAuthState({
      service: normalizedService,
      userId: userId ?? null,
      customState: state,
    });

    const queryParams = new URLSearchParams({
      client_id: appId,
      redirect_uri: finalRedirectUri,
      response_type: "code",
      scope: scopes.join(","),
      state: finalState,
    });

    const authUrl = `https://www.facebook.com/v21.0/dialog/oauth?${queryParams.toString()}`;

    return {
      authUrl,
      state: finalState,
      service: normalizedService,
      scopes,
    };
  }

  /**
   * Exchange code for tokens, upgrade to 60-day token, query profile, and persist.
   */
  async exchangeCodeAndSaveIntegration(params: {
    code: string;
    redirectUri?: string | undefined;
    userId?: string | undefined;
    service?: string | undefined;
    state?: string | undefined;
  }): Promise<MetaIntegrationResponse> {
    const { code, redirectUri } = params;
    const appId = envConfig.META_APP_ID;
    const appSecret = envConfig.META_APP_SECRET;

    if (!appId || !appSecret) {
      throw new ApiError(
        500,
        "Meta APP_ID or APP_SECRET is not configured in server environment",
      );
    }

    const finalRedirectUri = redirectUri || envConfig.META_REDIRECT_URI;

    // Verify HMAC-signed state if supplied to extract service and userId safely
    let resolvedService: MetaServiceType =
      params.service?.toLowerCase() === "instagram" ? "instagram" : "facebook";
    let resolvedUserId = params.userId;

    if (params.state) {
      const verified = verifySignedOAuthState(params.state);
      if (!verified) {
        throw new ApiError(400, "Invalid or expired OAuth state parameter");
      }
      resolvedService =
        verified.service.toLowerCase() === "instagram"
          ? "instagram"
          : "facebook";
      if (verified.userId && !resolvedUserId) {
        resolvedUserId = verified.userId;
      }
    }

    // 1. Exchange authorization code for short-lived user access token
    const tokenUrl = new URL("https://graph.facebook.com/v21.0/oauth/access_token");
    tokenUrl.searchParams.set("client_id", appId);
    tokenUrl.searchParams.set("client_secret", appSecret);
    tokenUrl.searchParams.set("redirect_uri", finalRedirectUri);
    tokenUrl.searchParams.set("code", code);

    const tokenRes = await fetch(tokenUrl.toString());
    const tokenJson = (await tokenRes.json().catch(() => ({}))) as Record<
      string,
      any
    >;

    if (!tokenRes.ok) {
      throw new ApiError(
        400,
        `Meta token exchange failed: ${tokenJson.error?.message || tokenRes.statusText}`,
        [tokenJson],
      );
    }

    const shortTokenData = tokenJson as {
      access_token: string;
      token_type: string;
      expires_in?: number;
    };

    // 2. Upgrade short-lived token to a 60-day long-lived access token
    const upgradeUrl = new URL(
      "https://graph.facebook.com/v21.0/oauth/access_token",
    );
    upgradeUrl.searchParams.set("grant_type", "fb_exchange_token");
    upgradeUrl.searchParams.set("client_id", appId);
    upgradeUrl.searchParams.set("client_secret", appSecret);
    upgradeUrl.searchParams.set("fb_exchange_token", shortTokenData.access_token);

    const upgradeRes = await fetch(upgradeUrl.toString());
    const upgradeJson = upgradeRes.ok
      ? ((await upgradeRes.json().catch(() => null)) as {
          access_token: string;
          token_type: string;
          expires_in?: number;
        } | null)
      : null;

    const longTokenData = upgradeJson ?? shortTokenData;

    const accessToken = longTokenData.access_token;
    const expiresIn = longTokenData.expires_in || 5184000; // default ~60 days
    const tokenExpiresAt = new Date(Date.now() + expiresIn * 1000);
    const accessTokenEnc = encryptToken(accessToken);

    // 3. Resolve & verify user
    let user;
    if (resolvedUserId) {
      user = await userRepository.findById(resolvedUserId);
      if (!user) {
        throw new ApiError(404, `User not found with id: ${resolvedUserId}`);
      }
    } else {
      user = await userRepository.getOrCreateDefaultUser();
    }

    // 4. Handle Platform-Specific Ingestion & Persistence
    if (resolvedService === "instagram") {
      const igProfile = await this.fetchInstagramProfile(accessToken);

      const { integration } = await metaRepository.upsertInstagramIntegration({
        userId: user.id,
        instagramUserId: igProfile.instagramUserId,
        accessTokenEnc,
        tokenExpiresAt,
        scopes: INSTAGRAM_SCOPES,
      });

      return {
        integrationId: integration.id,
        platform: "INSTAGRAM",
        status: integration.status as any,
        instagramAccount: igProfile,
        scopes: INSTAGRAM_SCOPES,
        lastSyncedAt: integration.lastSyncedAt?.toISOString(),
      };
    } else {
      const fbPageProfile = await this.fetchFacebookPageProfile(accessToken);

      const { integration } = await metaRepository.upsertFacebookIntegration({
        userId: user.id,
        accessTokenEnc,
        tokenType: longTokenData.token_type || "bearer",
        expiresIn,
        tokenExpiresAt,
        scopes: FACEBOOK_SCOPES,
      });

      return {
        integrationId: integration.id,
        platform: "FACEBOOK",
        status: integration.status as any,
        facebookPage: fbPageProfile,
        scopes: FACEBOOK_SCOPES,
        lastSyncedAt: integration.lastSyncedAt?.toISOString(),
      };
    }
  }

  /**
   * Fetch connected Instagram Business/Creator Account details.
   */
  async fetchInstagramProfile(
    userAccessToken: string,
  ): Promise<InstagramAccountProfile> {
    // 1. Query managed pages to locate linked Instagram Business Account
    const accountsUrl = `https://graph.facebook.com/v21.0/me/accounts?fields=id,name,instagram_business_account&access_token=${encodeURIComponent(userAccessToken)}`;
    const accountsRes = await fetch(accountsUrl);
    const accountsData = (await accountsRes.json().catch(() => ({}))) as {
      error?: { message?: string };
      data?: any[];
    };

    if (!accountsRes.ok) {
      throw new ApiError(
        accountsRes.status,
        `Failed to query Facebook Pages for linked Instagram: ${accountsData.error?.message || accountsRes.statusText}`,
      );
    }

    const pages = Array.isArray(accountsData.data) ? accountsData.data : [];
    const pageWithIg = pages.find(
      (p) => p?.instagram_business_account?.id,
    );

    if (!pageWithIg || !pageWithIg.instagram_business_account?.id) {
      // Return placeholder profile if user has not linked Instagram Business to a Page yet
      return {
        instagramUserId: "unknown",
        username: "instagram_creator",
        name: "Instagram Professional Account",
      };
    }

    const igId = pageWithIg.instagram_business_account.id;
    const igProfileUrl = `https://graph.facebook.com/v21.0/${igId}?fields=id,username,name,profile_picture_url,followers_count,media_count&access_token=${encodeURIComponent(userAccessToken)}`;
    const igRes = await fetch(igProfileUrl);

    if (!igRes.ok) {
      return {
        instagramUserId: igId,
        username: "connected_account",
      };
    }

    const data = (await igRes.json().catch(() => ({}))) as Record<string, any>;
    return {
      instagramUserId: data.id || igId,
      username: data.username || "instagram_user",
      name: data.name ?? null,
      profilePictureUrl: data.profile_picture_url ?? null,
      followersCount: data.followers_count ? Number(data.followers_count) : null,
      mediaCount: data.media_count ? Number(data.media_count) : null,
    };
  }

  /**
   * Fetch primary connected Facebook Page profile details.
   */
  async fetchFacebookPageProfile(
    userAccessToken: string,
  ): Promise<FacebookPageProfile> {
    const url = `https://graph.facebook.com/v21.0/me/accounts?fields=id,name,category,followers_count,fan_count,picture&access_token=${encodeURIComponent(userAccessToken)}`;
    const res = await fetch(url);
    const data = (await res.json().catch(() => ({}))) as {
      error?: { message?: string };
      data?: any[];
    };

    if (!res.ok) {
      throw new ApiError(
        res.status,
        `Failed to fetch Facebook Page profile: ${data.error?.message || res.statusText}`,
      );
    }

    const pages = Array.isArray(data.data) ? data.data : [];
    const page = pages[0];

    if (!page) {
      return {
        pageId: "unknown",
        name: "Personal Account (No Facebook Page Linked)",
      };
    }

    return {
      pageId: page.id,
      name: page.name || "Facebook Page",
      category: page.category ?? null,
      followersCount: page.followers_count ? Number(page.followers_count) : null,
      fanCount: page.fan_count ? Number(page.fan_count) : null,
      pictureUrl: page.picture?.data?.url ?? null,
    };
  }

  /**
   * Get active connection status for Facebook or Instagram.
   */
  async getStatus(
    platform: MetaServiceType,
    userId?: string | undefined,
  ) {
    const user = userId
      ? { id: userId }
      : await metaRepository.getOrCreateDefaultUser();

    if (platform === "instagram") {
      const integration = await metaRepository.findInstagramIntegration(user.id);
      if (!integration) {
        return {
          connected: false,
          platform: "INSTAGRAM",
          status: "NOT_CONNECTED",
        };
      }
      return {
        connected: integration.status === "ACTIVE",
        platform: "INSTAGRAM",
        status: integration.status,
        lastSyncedAt: integration.lastSyncedAt?.toISOString(),
        instagramUserId: integration.instagram?.instagramUserId,
        scopes: integration.instagram?.scopes || [],
      };
    } else {
      const integration = await metaRepository.findFacebookIntegration(user.id);
      if (!integration) {
        return {
          connected: false,
          platform: "FACEBOOK",
          status: "NOT_CONNECTED",
        };
      }
      return {
        connected: integration.status === "ACTIVE",
        platform: "FACEBOOK",
        status: integration.status,
        lastSyncedAt: integration.lastSyncedAt?.toISOString(),
        scopes: integration.facebook?.scopes || [],
      };
    }
  }
}

export const metaService = new MetaService();

export type MetaServiceType = "facebook" | "instagram";
export interface MetaAuthUrlResponse {
    authUrl: string;
    state: string;
    service: MetaServiceType;
    scopes: string[];
}
export interface MetaCallbackPayload {
    code: string;
    state?: string | null | undefined;
    service?: string | null | undefined;
    redirectUri?: string | null | undefined;
    userId?: string | null | undefined;
}
export interface FacebookPageProfile {
    pageId: string;
    name: string;
    category?: string | null | undefined;
    followersCount?: number | null | undefined;
    fanCount?: number | null | undefined;
    pictureUrl?: string | null | undefined;
}
export interface InstagramAccountProfile {
    instagramUserId: string;
    username: string;
    name?: string | null | undefined;
    profilePictureUrl?: string | null | undefined;
    followersCount?: number | null | undefined;
    mediaCount?: number | null | undefined;
}
export interface MetaIntegrationResponse {
    integrationId: string;
    platform: "FACEBOOK" | "INSTAGRAM";
    status: "ACTIVE" | "NEEDS_REAUTH" | "REVOKED";
    facebookPage?: FacebookPageProfile | undefined;
    instagramAccount?: InstagramAccountProfile | undefined;
    scopes: string[];
    lastSyncedAt?: string | undefined;
}
//# sourceMappingURL=meta.type.d.ts.map
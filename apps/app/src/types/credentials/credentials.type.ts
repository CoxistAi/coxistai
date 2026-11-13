export type PlatformKey = "youtube" | "instagram" | "facebook";

export type PlatformIntegrationStatus =
  | "CONNECTED"
  | "NEEDS_REAUTH"
  | "NOT_CONNECTED";

export interface PlatformCredentialItem {
  id: PlatformKey;
  name: string;
  badge: string;
  accountName?: string;
  accountHandle?: string;
  status: PlatformIntegrationStatus;
  lastSyncedAt?: string;
  scopes: string[];
  identityPills: string[];
  notes: string;
}

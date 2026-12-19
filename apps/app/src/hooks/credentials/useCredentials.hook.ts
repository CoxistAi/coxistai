"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  PlatformCredentialItem,
  PlatformKey,
} from "@/types/credentials/credentials.type";
import { validateIdentityPill } from "@/utils/youtube/youtubeFormat.util";

const INITIAL_PLATFORMS: PlatformCredentialItem[] = [
  {
    id: "youtube",
    name: "YouTube",
    badge: "M1 · Active",
    accountName: "No connected account",
    accountHandle: "OAuth required",
    status: "NOT_CONNECTED",
    scopes: ["youtube.readonly", "yt-analytics.readonly"],
    identityPills: ["storytelling", "cooking", "family and kids"],
    notes:
      "Read-only access to YouTube Data & Analytics APIs. Token refreshed automatically.",
  },
  {
    id: "instagram",
    name: "Instagram",
    badge: "M2 · Planned",
    accountName: "No connected account",
    accountHandle: "OAuth required",
    status: "NOT_CONNECTED",
    scopes: ["instagram_basic", "instagram_manage_insights"],
    identityPills: ["lifestyle", "styling", "family growth tips"],
    notes:
      "Requires an Instagram professional (Creator or Business) account via Meta Graph API.",
  },
  {
    id: "facebook",
    name: "Facebook",
    badge: "M3 · Planned",
    accountName: "No connected account",
    accountHandle: "OAuth required",
    status: "NOT_CONNECTED",
    scopes: ["pages_show_list", "read_insights"],
    identityPills: ["recipes", "community food", "live workshops"],
    notes:
      "Connects creator Facebook page reach and post metrics through Meta OAuth.",
  },
];

const STATUS_ENDPOINTS: Record<PlatformKey, string> = {
  youtube: "/api/v1/auth/youtube/status",
  instagram: "/api/v1/auth/instagram/status",
  facebook: "/api/v1/auth/facebook/status",
};

function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";
}

function mapBackendStatus(
  status?: string,
): PlatformCredentialItem["status"] {
  if (status === "ACTIVE") return "CONNECTED";
  if (status === "NEEDS_REAUTH") return "NEEDS_REAUTH";
  return "NOT_CONNECTED";
}

export function useCredentials() {
  const [platforms, setPlatforms] =
    useState<PlatformCredentialItem[]>(INITIAL_PLATFORMS);
  const [pillInputs, setPillInputs] = useState<Record<PlatformKey, string>>({
    youtube: "",
    instagram: "",
    facebook: "",
  });
  const [pillErrors, setPillErrors] = useState<
    Record<PlatformKey, string | null>
  >({
    youtube: null,
    instagram: null,
    facebook: null,
  });
  const [connectionErrors, setConnectionErrors] = useState<
    Record<PlatformKey, string | null>
  >({
    youtube: null,
    instagram: null,
    facebook: null,
  });
  const [isUpdating, setIsUpdating] = useState<Record<PlatformKey, boolean>>({
    youtube: false,
    instagram: false,
    facebook: false,
  });

  // Hydrate real connection status from the backend API
  useEffect(() => {
    let cancelled = false;
    const apiBaseUrl = getApiBaseUrl();

    async function hydrateStatuses() {
      const keys: PlatformKey[] = ["youtube", "instagram", "facebook"];
      const results = await Promise.allSettled(
        keys.map(async (key) => {
          const res = await fetch(`${apiBaseUrl}${STATUS_ENDPOINTS[key]}`);
          const json = (await res.json().catch(() => ({}))) as {
            success?: boolean;
            data?: {
              connected?: boolean;
              status?: string;
              lastSyncedAt?: string;
              channelUserId?: string;
              instagramUserId?: string;
              scopes?: string[];
            };
          };
          return { key, ok: res.ok && json.success, data: json.data };
        }),
      );

      if (cancelled) return;

      setPlatforms((prev) =>
        prev.map((platform) => {
          const entry = results.find(
            (r) => r.status === "fulfilled" && r.value.key === platform.id,
          );
          if (!entry || entry.status !== "fulfilled" || !entry.value.ok) {
            return platform;
          }
          const data = entry.value.data;
          if (!data) return platform;

          const status = mapBackendStatus(data.status);
          const accountHandle =
            data.channelUserId || data.instagramUserId || platform.accountHandle;
          const lastSyncedAt = data.lastSyncedAt
            ? new Date(data.lastSyncedAt).toLocaleString()
            : undefined;

          return {
            ...platform,
            status,
            accountName:
              status === "CONNECTED"
                ? `${platform.name} connected`
                : "No connected account",
            accountHandle: status === "CONNECTED" ? accountHandle : "OAuth required",
            ...(lastSyncedAt ? { lastSyncedAt } : {}),
            ...(data.scopes && data.scopes.length > 0
              ? { scopes: data.scopes }
              : {}),
          };
        }),
      );
    }

    void hydrateStatuses();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSetPillInput = useCallback((id: PlatformKey, val: string) => {
    setPillInputs((prev) => ({ ...prev, [id]: val }));
    setPillErrors((prev) => ({ ...prev, [id]: null }));
  }, []);

  const handleAddPill = useCallback(
    (id: PlatformKey) => {
      const targetPlatform = platforms.find((p) => p.id === id);
      if (!targetPlatform) return;
      const rawInput = pillInputs[id] || "";
      const result = validateIdentityPill(rawInput, targetPlatform.identityPills);
      if (!result.ok) {
        setPillErrors((prev) => ({ ...prev, [id]: result.error }));
        return;
      }
      setPlatforms((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, identityPills: [...p.identityPills, result.value] }
            : p,
        ),
      );
      setPillInputs((prev) => ({ ...prev, [id]: "" }));
      setPillErrors((prev) => ({ ...prev, [id]: null }));
    },
    [platforms, pillInputs],
  );

  const handleRemovePill = useCallback((id: PlatformKey, pillToRemove: string) => {
    setPlatforms((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              identityPills: p.identityPills.filter(
                (pItem) => pItem !== pillToRemove,
              ),
            }
          : p,
      ),
    );
  }, []);

  const handleToggleConnection = useCallback(
    async (id: PlatformKey) => {
      if (isUpdating[id]) return;

      setIsUpdating((prev) => ({ ...prev, [id]: true }));
      setConnectionErrors((prev) => ({ ...prev, [id]: null }));

      try {
        const apiBaseUrl = getApiBaseUrl();
        const redirectUri = `${window.location.origin}/api/v1/credentials/callback`;

        const authEndpoint =
          id === "youtube"
            ? `${apiBaseUrl}/api/v1/auth/google/url?service=youtube&redirectUri=${encodeURIComponent(redirectUri)}`
            : `${apiBaseUrl}/api/v1/auth/meta/url?service=${id}&redirectUri=${encodeURIComponent(redirectUri)}`;

        const response = await fetch(authEndpoint);
        const result = (await response.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
          data?: { authUrl?: string };
        };

        if (response.ok && result.success && result.data?.authUrl) {
          window.location.href = result.data.authUrl;
          return;
        }

        const errorMsg =
          result.message || `Failed to start ${id} OAuth flow.`;
        setConnectionErrors((prev) => ({ ...prev, [id]: errorMsg }));
      } catch (err) {
        const errorMsg =
          err instanceof Error
            ? err.message
            : `Unable to reach the API server for ${id}.`;
        setConnectionErrors((prev) => ({ ...prev, [id]: errorMsg }));
      } finally {
        setIsUpdating((prev) => ({ ...prev, [id]: false }));
      }
    },
    [isUpdating],
  );

  return {
    platforms,
    pillInputs,
    pillErrors,
    connectionErrors,
    isUpdating,
    handleSetPillInput,
    handleAddPill,
    handleRemovePill,
    handleToggleConnection,
  };
}

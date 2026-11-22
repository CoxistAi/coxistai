"use client";

import { useCallback, useState } from "react";
import type { PlatformCredentialItem, PlatformKey } from "@/types/credentials/credentials.type";
import { validateIdentityPill } from "@/utils/youtube/youtubeFormat.util";

const INITIAL_PLATFORMS: PlatformCredentialItem[] = [
  {
    id: "youtube",
    name: "YouTube",
    badge: "M1 · Active",
    accountName: "Saffron & Hearth",
    accountHandle: "@saffronandhearth",
    status: "CONNECTED",
    lastSyncedAt: "Today, 6:15 PM PT",
    scopes: ["youtube.readonly", "yt-analytics.readonly"],
    identityPills: ["storytelling", "cooking", "family and kids"],
    notes: "Read-only access to YouTube Data & Analytics APIs. Token refreshed automatically.",
  },
  {
    id: "instagram",
    name: "Instagram",
    badge: "M2 · Planned",
    accountName: "Saffron & Hearth Lifestyle",
    accountHandle: "@saffronandhearth_life",
    status: "NOT_CONNECTED",
    scopes: ["instagram_basic", "instagram_manage_insights"],
    identityPills: ["lifestyle", "styling", "family growth tips"],
    notes: "Requires an Instagram professional (Creator or Business) account via Meta Graph API.",
  },
  {
    id: "facebook",
    name: "Facebook",
    badge: "M3 · Planned",
    accountName: "Saffron & Hearth Community",
    accountHandle: "fb.com/saffronandhearth",
    status: "NOT_CONNECTED",
    scopes: ["pages_show_list", "read_insights"],
    identityPills: ["recipes", "community food", "live workshops"],
    notes: "Connects creator Facebook page reach and post metrics through Meta OAuth.",
  },
];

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
  const [isUpdating, setIsUpdating] = useState<Record<PlatformKey, boolean>>({
    youtube: false,
    instagram: false,
    facebook: false,
  });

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
              identityPills: p.identityPills.filter((pItem) => pItem !== pillToRemove),
            }
          : p,
      ),
    );
  }, []);

  const handleToggleConnection = useCallback(
    async (id: PlatformKey) => {
      if (isUpdating[id]) return;

      // If YouTube, Instagram, or Facebook is requested, initiate real OAuth flow
      if (id === "youtube" || id === "instagram" || id === "facebook") {
        setIsUpdating((prev) => ({ ...prev, [id]: true }));
        try {
          const apiBaseUrl =
            process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";
          const redirectUri = `${window.location.origin}/api/v1/credentials/callback`;

          const authEndpoint =
            id === "youtube"
              ? `${apiBaseUrl}/api/v1/auth/google/url?service=youtube&redirectUri=${encodeURIComponent(redirectUri)}`
              : `${apiBaseUrl}/api/v1/auth/meta/url?service=${id}&redirectUri=${encodeURIComponent(redirectUri)}`;

          const response = await fetch(authEndpoint);
          const result = (await response.json().catch(() => ({}))) as Record<string, any>;

          if (response.ok && result.success && result.data?.authUrl) {
            if (typeof window !== "undefined") {
              window.location.href = result.data.authUrl;
            }
            return;
          }
          console.error(`Failed to get OAuth URL for ${id}:`, result.message || response.statusText);
        } catch (err) {
          console.error(`Failed to get OAuth URL for ${id}`, err);
        } finally {
          setIsUpdating((prev) => ({ ...prev, [id]: false }));
        }
        return;
      }

      setIsUpdating((prev) => ({ ...prev, [id]: true }));
      try {
        await new Promise((r) => setTimeout(r, 1200));
        setPlatforms((prev) =>
          prev.map((p) => {
            if (p.id !== id) return p;
            if (p.status === "CONNECTED") {
              return { ...p, status: "NEEDS_REAUTH" };
            }
            if (p.status === "NEEDS_REAUTH") {
              return { ...p, status: "CONNECTED" };
            }
            return {
              ...p,
              status: "CONNECTED",
              lastSyncedAt: "Just now",
            };
          }),
        );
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
    isUpdating,
    handleSetPillInput,
    handleAddPill,
    handleRemovePill,
    handleToggleConnection,
  };
}

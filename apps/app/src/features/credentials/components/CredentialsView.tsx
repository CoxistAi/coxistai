"use client";

import { useCredentials } from "@/hooks/credentials/useCredentials.hook";
import { DashboardSidebar } from "@/features/youtubeDashboard/components/DashboardSidebar";
import { PlatformCredentialCard } from "@/features/credentials/components/PlatformCredentialCard";
import { useState } from "react";

export function CredentialsView() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {
    platforms,
    pillInputs,
    pillErrors,
    isUpdating,
    handleSetPillInput,
    handleAddPill,
    handleRemovePill,
    handleToggleConnection,
  } = useCredentials();

  const youtubePlatform = platforms.find((p) => p.id === "youtube");
  const credentialStatus =
    youtubePlatform?.status === "CONNECTED" ? "ACTIVE" : "NEEDS_REAUTH";

  return (
    <div className="flex min-h-screen w-full bg-zinc-50/70 dark:bg-zinc-950">
      <DashboardSidebar
        config={{
          isOpen: sidebarOpen,
          channelName: youtubePlatform?.accountName || "Saffron & Hearth",
          channelHandle: youtubePlatform?.accountHandle || "@saffronandhearth",
          lastSyncedAt: youtubePlatform?.lastSyncedAt || "Today, 6:15 PM PT",
          credentialStatus,
          isUpdatingCredential: isUpdating.youtube,
        }}
        onClose={() => setSidebarOpen(false)}
        onToggleCredential={() => handleToggleConnection("youtube")}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-3 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation sidebar"
                className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 lg:hidden"
              >
                ☰
              </button>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-xl">
                  Platform Credentials &amp; Identity
                </h1>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  Manage OAuth read-only access and per-platform identity pills
                  for tailored AI OKRs and summaries.
                </p>
              </div>
            </div>
          </header>

          <main className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <PlatformCredentialCard
                key={platform.id}
                platform={platform}
                pillInput={pillInputs[platform.id] || ""}
                pillError={pillErrors[platform.id]}
                isUpdating={isUpdating[platform.id]}
                onPillInputChange={(v) => handleSetPillInput(platform.id, v)}
                onAddPill={() => handleAddPill(platform.id)}
                onRemovePill={(pill) => handleRemovePill(platform.id, pill)}
                onToggleConnection={() => handleToggleConnection(platform.id)}
              />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}

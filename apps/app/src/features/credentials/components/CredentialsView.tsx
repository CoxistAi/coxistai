"use client";

import { useCredentials } from "@/hooks/credentials/useCredentials.hook";
import { DashboardSidebar } from "@/features/youtubeDashboard/components/DashboardSidebar";
import { PlatformCredentialCard } from "@/features/credentials/components/PlatformCredentialCard";
import { useEffect, useState } from "react";

export function CredentialsView() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const {
    platforms,
    pillInputs,
    pillErrors,
    connectionErrors,
    isUpdating,
    handleSetPillInput,
    handleAddPill,
    handleRemovePill,
    handleToggleConnection,
  } = useCredentials();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const success = params.get("success");
    const error = params.get("error");
    if (error) {
      setBanner({ type: "error", message: error });
    } else if (success) {
      const label = success.replace(/_connected$/, "");
      setBanner({
        type: "success",
        message: `${label.charAt(0).toUpperCase()}${label.slice(1)} account connected successfully.`,
      });
    }
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-zinc-50/70 dark:bg-zinc-950">
      <DashboardSidebar
        config={{
          isOpen: sidebarOpen,
        }}
        onClose={() => setSidebarOpen(false)}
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
            {banner && (
              <div
                role={banner.type === "error" ? "alert" : "status"}
                className={`col-span-full flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs ${
                  banner.type === "error"
                    ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                }`}
              >
                <span>{banner.message}</span>
                <button
                  type="button"
                  aria-label="Dismiss message"
                  onClick={() => setBanner(null)}
                  className="ml-3 font-medium opacity-75 hover:opacity-100"
                >
                  ×
                </button>
              </div>
            )}
            {platforms.map((platform) => (
              <PlatformCredentialCard
                key={platform.id}
                platform={platform}
                pillInput={pillInputs[platform.id] || ""}
                pillError={pillErrors[platform.id]}
                connectionError={connectionErrors[platform.id]}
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

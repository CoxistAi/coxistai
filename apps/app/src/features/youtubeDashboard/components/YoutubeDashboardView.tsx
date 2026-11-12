"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useYoutubeDashboard } from "@/hooks/youtube/useYoutubeDashboard.hook";
import type {
  ContentTypeFilter,
  DashboardTab,
  DateRangeOption,
} from "@/types/youtube/youtubeDashboard.type";
import { AudienceTab } from "@/features/youtubeDashboard/components/AudienceTab";
import { ContentTab } from "@/features/youtubeDashboard/components/ContentTab";
import { DashboardSidebar } from "@/features/youtubeDashboard/components/DashboardSidebar";
import { DashboardSkeleton } from "@/features/youtubeDashboard/components/DashboardSkeleton";
import { GoalsTab } from "@/features/youtubeDashboard/components/GoalsTab";
import { OverviewTab } from "@/features/youtubeDashboard/components/OverviewTab";
import { TrendsTab } from "@/features/youtubeDashboard/components/TrendsTab";

const TABS: { id: DashboardTab; label: string; href: string }[] = [
  { id: "overview", label: "Overview", href: "/youtube/overview" },
  { id: "content", label: "Content", href: "/youtube/content" },
  { id: "audience", label: "Audience", href: "/youtube/audience" },
  { id: "trends", label: "Trends & AI", href: "/youtube/trends" },
  { id: "goals", label: "OKRs & KPIs", href: "/youtube/goals" },
];

const DATE_RANGES: DateRangeOption[] = [7, 28, 90];

const CONTENT_TYPES: { id: ContentTypeFilter; label: string }[] = [
  { id: "ALL", label: "All" },
  { id: "VIDEO", label: "Videos" },
  { id: "SHORT", label: "Shorts" },
  { id: "LIVE", label: "Live" },
];

interface YoutubeDashboardViewProps {
  currentTab: DashboardTab;
}

export function YoutubeDashboardView({ currentTab }: YoutubeDashboardViewProps) {
  const {
    mounted,
    activeTab,
    goalsSubTab,
    setGoalsSubTab,
    sidebarOpen,
    setSidebarOpen,
    credentialStatus,
    isUpdatingCredential,
    handleToggleCredential,
    dateRange,
    setDateRange,
    contentType,
    setContentType,
    isRefreshing,
    handleRefresh,
    dataset,
    selectedVideo,
    setSelectedVideoId,
    pillInput,
    setPillInput,
    pillError,
    handleAddPill,
    handleRemovePill,
    handleUpdateOkrStatus,
  } = useYoutubeDashboard(currentTab);

  const searchParams = useSearchParams();
  const buildTabHref = (tabHref: string, tabId: DashboardTab) => {
    const params = new URLSearchParams(searchParams.toString());
    // Strip subtab parameter if navigating to any non-goals tab
    if (tabId !== "goals") {
      params.delete("subtab");
    }
    const q = params.toString();
    return q ? `${tabHref}?${q}` : tabHref;
  };

  if (!mounted) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex min-h-screen w-full bg-zinc-50/70 dark:bg-zinc-950">
      <DashboardSidebar
        config={{
          isOpen: sidebarOpen,
          channelName: dataset.channelName,
          channelHandle: dataset.channelHandle,
          lastSyncedAt: dataset.lastSyncedAt,
          credentialStatus,
          isUpdatingCredential,
        }}
        onClose={() => setSidebarOpen(false)}
        onToggleCredential={handleToggleCredential}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="mx-auto w-full max-w-[1440px] space-y-5 px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80 lg:flex-row lg:items-center lg:justify-between">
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
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-xl">
                    {dataset.channelName}
                  </h1>
                  <span className="text-xs text-zinc-400">
                    {dataset.channelHandle}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  Is the channel growing, and what&apos;s driving it? · Through{" "}
                  {dataset.dataThroughDate} ({dataset.timezoneLabel})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-zinc-200/80 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                {DATE_RANGES.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setDateRange(range)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      dateRange === range
                        ? "bg-[#3e63dd]/[0.08] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/20"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    {range}d
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-lg border border-zinc-200/80 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                {CONTENT_TYPES.map((ct) => (
                  <button
                    key={ct.id}
                    type="button"
                    onClick={() => setContentType(ct.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      contentType === ct.id
                        ? "bg-[#3e63dd]/[0.08] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/20"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    {ct.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={isRefreshing}
                onClick={handleRefresh}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {isRefreshing && (
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                )}
                {isRefreshing ? "Syncing..." : "Refresh"}
              </button>
            </div>
          </header>

          {credentialStatus === "NEEDS_REAUTH" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-3 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
              <span>
                <strong>YouTube credential needs re-authentication.</strong>{" "}
                Showing cached snapshot through {dataset.dataThroughDate}.
              </span>
              <button
                type="button"
                disabled={isUpdatingCredential}
                onClick={handleToggleCredential}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#3e63dd] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#3556c7] disabled:opacity-60"
              >
                {isUpdatingCredential && (
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                )}
                {isUpdatingCredential ? "Reconnecting..." : "Reconnect now"}
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Dashboard tabs"
              className="inline-flex rounded-lg border border-zinc-200/80 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              {TABS.map((tab) => (
                <Link
                  key={tab.id}
                  href={buildTabHref(tab.href, tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#3e63dd]/[0.08] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/20"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              {dataset.identityPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {pill}
                  <button
                    type="button"
                    aria-label={`Remove ${pill}`}
                    onClick={() => handleRemovePill(pill)}
                    className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    ×
                  </button>
                </span>
              ))}
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={pillInput}
                  onChange={(e) => setPillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddPill();
                  }}
                  placeholder="+ Add niche pill"
                  className="w-32 rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#3e63dd] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={handleAddPill}
                  className="rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Add
                </button>
              </div>
              {pillError && (
                <span className="text-[11px] text-rose-600 dark:text-rose-400">
                  {pillError}
                </span>
              )}
            </div>
          </div>

          <main>
            {activeTab === "overview" && <OverviewTab dataset={dataset} />}
            {activeTab === "content" && (
              <ContentTab
                dataset={dataset}
                selectedVideo={selectedVideo}
                onSelectVideo={setSelectedVideoId}
              />
            )}
            {activeTab === "audience" && <AudienceTab dataset={dataset} />}
            {activeTab === "trends" && (
              <TrendsTab
                dataset={dataset}
                onUpdateOkrStatus={handleUpdateOkrStatus}
              />
            )}
            {activeTab === "goals" && (
              <GoalsTab
                dataset={dataset}
                activeSubTab={goalsSubTab}
                onSelectSubTab={setGoalsSubTab}
                onUpdateOkrStatus={handleUpdateOkrStatus}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

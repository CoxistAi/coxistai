"use client";

import type {
  GoalsSubTab,
  OkrSuggestion,
  YoutubeDashboardDataset,
} from "@/types/youtube/youtubeDashboard.type";
import { formatDelta } from "@/utils/youtube/youtubeFormat.util";

interface GoalsTabProps {
  dataset: YoutubeDashboardDataset;
  activeSubTab: GoalsSubTab;
  onSelectSubTab: (tab: GoalsSubTab) => void;
  onUpdateOkrStatus: (id: string, status: OkrSuggestion["status"]) => void;
}

export function GoalsTab({
  dataset,
  activeSubTab,
  onSelectSubTab,
  onUpdateOkrStatus,
}: GoalsTabProps) {
  const { kpis, okrs, identityPills } = dataset;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Row-level KPI &amp; OKR recommendations
          </h2>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Targets computed from cached snapshots
            {identityPills.length > 0
              ? ` · Tailored to ${identityPills.join(", ")}`
              : " · Add identity pills for tailored goals"}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Goals sub-tabs"
          className="inline-flex rounded-lg border border-zinc-200/80 bg-zinc-50/70 p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === "kpi"}
            onClick={() => onSelectSubTab("kpi")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeSubTab === "kpi"
                ? "bg-[#3e63dd]/[0.08] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/20"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            <span>KPI</span>
            <span className="font-mono text-[10px] opacity-75">
              {kpis.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === "okr"}
            onClick={() => onSelectSubTab("okr")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeSubTab === "okr"
                ? "bg-[#3e63dd]/[0.08] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/20"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            <span>OKR</span>
            <span className="font-mono text-[10px] opacity-75">
              {okrs.length}
            </span>
          </button>
        </div>
      </div>

      {activeSubTab === "kpi" && (
        <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="hidden grid-cols-12 gap-4 border-b border-zinc-100 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:border-zinc-800 md:grid">
            <div className="col-span-4">KPI &amp; API source</div>
            <div className="col-span-2 text-right">Baseline</div>
            <div className="col-span-2 text-right">Current</div>
            <div className="col-span-2 text-right">Target</div>
            <div className="col-span-1 text-right">Delta</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
            {kpis.map((kpi) => {
              const isPositive = kpi.deltaPercent >= 0;
              return (
                <div
                  key={kpi.id}
                  className="px-5 py-3.5 transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30"
                >
                  <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-4">
                    <div className="md:col-span-4">
                      <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {kpi.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        {kpi.source}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs md:col-span-2 md:block md:text-right">
                      <span className="text-zinc-400 md:hidden">Baseline</span>
                      <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                        {kpi.baseline}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs md:col-span-2 md:block md:text-right">
                      <span className="text-zinc-400 md:hidden">Current</span>
                      <span className="font-mono font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                        {kpi.current}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs md:col-span-2 md:block md:text-right">
                      <span className="text-zinc-400 md:hidden">Target</span>
                      <span className="font-mono font-medium tabular-nums text-[#3e63dd]">
                        {kpi.target}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs md:col-span-1 md:block md:text-right">
                      <span className="text-zinc-400 md:hidden">Delta</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          isPositive
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {formatDelta(kpi.deltaPercent)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between md:col-span-1 md:justify-end">
                      <span className="text-xs text-zinc-400 md:hidden">
                        Status
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                          kpi.status === "ON_TRACK"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : kpi.status === "WATCH"
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                              : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                        }`}
                      >
                        {kpi.status === "ON_TRACK"
                          ? "On track"
                          : kpi.status === "WATCH"
                            ? "Watch"
                            : "Off track"}
                      </span>
                    </div>
                  </div>

                  {/* Slim 3px progress track along the row's bottom edge */}
                  <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-[#3e63dd]"
                      style={{ width: `${Math.min(100, kpi.progressPercent)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === "okr" && (
        <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="hidden grid-cols-12 gap-4 border-b border-zinc-100 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:border-zinc-800 md:grid">
            <div className="col-span-4">Objective</div>
            <div className="col-span-5">Key results (baseline → target)</div>
            <div className="col-span-1 text-right">Status</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
            {okrs.map((okr) => (
              <div
                key={okr.id}
                className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 md:grid-cols-12 md:gap-4"
              >
                <div className="md:col-span-4">
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {okr.objective}
                  </div>
                </div>

                <div className="space-y-1.5 md:col-span-5">
                  {okr.keyResults.map((kr) => (
                    <div
                      key={kr.label}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-100 bg-zinc-50/70 px-2.5 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                      <span className="text-zinc-700 dark:text-zinc-300">
                        {kr.label}
                      </span>
                      <span className="font-mono tabular-nums text-zinc-500">
                        {kr.baseline} →{" "}
                        <strong className="text-[#3e63dd]">{kr.target}</strong>{" "}
                        <span className="text-[10px] text-zinc-400">
                          ({kr.deadline})
                        </span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between md:col-span-1 md:justify-end">
                  <span className="text-xs text-zinc-400 md:hidden">Status</span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                      okr.status === "ACCEPTED"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : okr.status === "DISMISSED"
                          ? "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                          : "bg-[#3e63dd]/10 text-[#3e63dd]"
                    }`}
                  >
                    {okr.status}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 md:col-span-2">
                  {okr.status === "SUGGESTED" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onUpdateOkrStatus(okr.id, "ACCEPTED")}
                        className="rounded-md bg-[#3e63dd] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#3556c7]"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateOkrStatus(okr.id, "DISMISSED")}
                        className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        Dismiss
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onUpdateOkrStatus(okr.id, "SUGGESTED")}
                      className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-500 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

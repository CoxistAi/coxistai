"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  OkrSuggestion,
  YoutubeDashboardDataset,
} from "@/types/youtube/youtubeDashboard.type";
import { formatCompactNumber } from "@/utils/youtube/youtubeFormat.util";
import { KpiCard } from "@/features/youtubeDashboard/components/KpiCard";

interface TrendsTabProps {
  dataset: YoutubeDashboardDataset;
  onUpdateOkrStatus: (id: string, status: OkrSuggestion["status"]) => void;
}

export function TrendsTab({ dataset, onUpdateOkrStatus }: TrendsTabProps) {
  const {
    dailySeries,
    dayOfWeekPattern,
    derivedTrends,
    weeklySummaryText,
    okrs,
  } = dataset;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          metric={{
            label: "Sub conversion",
            value: `${derivedTrends.subscriberConversionPer1k}`,
            sublabel: "Net subs per 1,000 views",
            badge: "Derived",
          }}
        />
        <KpiCard
          metric={{
            label: "Median vs mean",
            value: formatCompactNumber(derivedTrends.medianViewsPerVideo),
            sublabel: `Mean: ${formatCompactNumber(derivedTrends.meanViewsPerVideo)} / video`,
            badge: "Derived",
          }}
        />
        <KpiCard
          metric={{
            label: "Upload cadence",
            value: `${derivedTrends.uploadCadencePerWeek}/wk`,
            sublabel: "From Data API publish dates",
            badge: "Derived",
          }}
        />
        <KpiCard
          metric={{
            label: "Best day in range",
            value: derivedTrends.bestDay.date,
            sublabel: `${formatCompactNumber(derivedTrends.bestDay.views)} views (low: ${derivedTrends.worstDay.date})`,
            badge: "Derived",
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Views vs 7-day moving average
          </h2>
          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
            Smoothed trend computed from cached daily snapshots
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={dailySeries}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e4e4e7"
                  strokeOpacity={0.6}
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tickFormatter={formatCompactNumber}
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f4f4f5",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Line
                  type="monotone"
                  dataKey="views"
                  name="Daily views"
                  stroke="#94a3b8"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="movingAvgViews"
                  name="7-day moving avg"
                  stroke="#3e63dd"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Day-of-week performance
          </h2>
          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
            Average views by weekday across cached snapshots
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dayOfWeekPattern}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e4e4e7"
                  strokeOpacity={0.6}
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tickFormatter={formatCompactNumber}
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f4f4f5",
                  }}
                />
                <Bar
                  dataKey="avgViews"
                  name="Avg views"
                  fill="#3e63dd"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Weekly plain-language summary
          </h2>
          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
            Grounded strictly in synced snapshot numbers
          </p>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                What changed
              </dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {weeklySummaryText.whatChanged}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Best-performing content
              </dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {weeklySummaryText.bestContent}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                One thing to watch
              </dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {weeklySummaryText.oneThingToWatch}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Suggested OKRs
          </h2>
          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
            Measurable targets bounded by recent channel trends
          </p>
          <div className="space-y-3">
            {okrs.map((okr) => (
              <div
                key={okr.id}
                className="rounded-lg border border-zinc-200/80 p-3.5 dark:border-zinc-800"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {okr.objective}
                  </h3>
                  <span className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {okr.status}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                  {okr.keyResults.map((kr) => (
                    <li key={kr.label}>
                      {kr.label}: {kr.baseline} →{" "}
                      <strong className="font-mono text-zinc-900 dark:text-zinc-100">
                        {kr.target}
                      </strong>{" "}
                      (by {kr.deadline})
                    </li>
                  ))}
                </ul>
                {okr.status === "SUGGESTED" && (
                  <div className="mt-3 flex gap-2">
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
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

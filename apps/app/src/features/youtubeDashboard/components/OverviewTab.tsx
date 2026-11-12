"use client";

import { useId, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  OverviewMetricKey,
  YoutubeDashboardDataset,
} from "@/types/youtube/youtubeDashboard.type";
import {
  formatCompactNumber,
  formatDurationSeconds,
} from "@/utils/youtube/youtubeFormat.util";
import { KpiCard } from "@/features/youtubeDashboard/components/KpiCard";
import { UnavailableMetricNotice } from "@/features/youtubeDashboard/components/UnavailableMetricNotice";

interface OverviewTabProps {
  dataset: YoutubeDashboardDataset;
}

const METRIC_CONFIG: Record<
  OverviewMetricKey,
  { label: string; currentKey: string; prevKey: string; unit: string }
> = {
  views: {
    label: "Views",
    currentKey: "views",
    prevKey: "previousViews",
    unit: "views",
  },
  watchTimeHours: {
    label: "Watch time",
    currentKey: "watchTimeHours",
    prevKey: "previousWatchTimeHours",
    unit: "hours",
  },
  netSubscribers: {
    label: "Net subscribers",
    currentKey: "netSubscribers",
    prevKey: "previousNetSubscribers",
    unit: "subscribers",
  },
};

export function OverviewTab({ dataset }: OverviewTabProps) {
  const { overview, dailySeries, topContent, dataThroughDate, timezoneLabel } =
    dataset;
  const [selectedMetric, setSelectedMetric] =
    useState<OverviewMetricKey>("views");
  const gradientId = useId();

  const activeConfig = METRIC_CONFIG[selectedMetric];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          metric={{
            label: "Views",
            value: formatCompactNumber(overview.views),
            sublabel: `Engaged: ${formatCompactNumber(overview.engagedViews)}`,
            deltaPercent: overview.viewsDeltaPercent,
          }}
          isSelected={selectedMetric === "views"}
          onSelect={() => setSelectedMetric("views")}
        />
        <KpiCard
          metric={{
            label: "Watch time (h)",
            value: formatCompactNumber(overview.watchTimeHours),
            sublabel: `Avg ${formatCompactNumber(overview.avgViewsPerVideo)} / video`,
            deltaPercent: overview.watchTimeDeltaPercent,
          }}
          isSelected={selectedMetric === "watchTimeHours"}
          onSelect={() => setSelectedMetric("watchTimeHours")}
        />
        <KpiCard
          metric={{
            label: "Net subscribers",
            value: `+${formatCompactNumber(overview.netSubscribers)}`,
            sublabel: `Total: ${formatCompactNumber(overview.totalSubscribers)}`,
            deltaPercent: overview.netSubscribersDeltaPercent,
          }}
          isSelected={selectedMetric === "netSubscribers"}
          onSelect={() => setSelectedMetric("netSubscribers")}
        />
        <KpiCard
          metric={{
            label: "Engagement rate",
            value: `${overview.engagementRatePercent}%`,
            sublabel: `${formatCompactNumber(overview.likes)} likes · ${formatCompactNumber(overview.comments)} comments`,
            badge: "Derived",
          }}
        />
      </div>

      <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {activeConfig.label} over time
              </h2>
              <span className="text-xs text-zinc-400">vs previous period</span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Data through {dataThroughDate} ({timezoneLabel}) · 48–72h API lag
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#3e63dd]" />
              Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 border-t-2 border-dashed border-zinc-400" />
              Previous period
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={dailySeries}
              margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3e63dd" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#3e63dd" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey={activeConfig.currentKey}
                name={`Current (${activeConfig.unit})`}
                stroke="#3e63dd"
                strokeWidth={2}
                fillOpacity={1}
                fill={`url(#${gradientId})`}
              />
              <Line
                type="monotone"
                dataKey={activeConfig.prevKey}
                name={`Previous period (${activeConfig.unit})`}
                stroke="#94a3b8"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Top performing content
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Ranked by views with average view duration and CTR
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-500">
            {topContent.length} videos
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 text-[11px] uppercase tracking-wider text-zinc-400 dark:border-zinc-800">
                <th className="pb-2.5 font-medium">Video title</th>
                <th className="pb-2.5 font-medium">Format</th>
                <th className="pb-2.5 text-right font-medium">Views</th>
                <th className="pb-2.5 text-right font-medium">Avg duration</th>
                <th className="pb-2.5 text-right font-medium">Watch time (h)</th>
                <th className="pb-2.5 text-right font-medium">CTR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
              {topContent.map((item) => (
                <tr key={item.id} className="text-zinc-800 dark:text-zinc-200">
                  <td className="py-3 pr-4 font-medium text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      {item.contentType}
                    </span>
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {formatCompactNumber(item.views)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                    {formatDurationSeconds(item.avgViewDurationSec)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                    {formatCompactNumber(item.watchTimeHours)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {item.ctrPercent}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <UnavailableMetricNotice
        title="Unavailable in YouTube API (Overview)"
        items={["Real-time views (last 48 hours or 60 minutes)"]}
        guidance="YouTube Studio real-time views are not exposed by the Analytics or Data APIs. CoxistAi shows cached snapshots through the latest processed Pacific Time day."
      />
    </div>
  );
}

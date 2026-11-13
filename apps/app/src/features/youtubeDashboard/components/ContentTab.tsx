"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  TopContentItem,
  YoutubeDashboardDataset,
} from "@/types/youtube/youtubeDashboard.type";
import { formatCompactNumber } from "@/utils/youtube/youtubeFormat.util";
import { KpiCard } from "@/features/youtubeDashboard/components/KpiCard";
import { UnavailableMetricNotice } from "@/features/youtubeDashboard/components/UnavailableMetricNotice";

interface ContentTabProps {
  dataset: YoutubeDashboardDataset;
  selectedVideo: TopContentItem | null;
  onSelectVideo: (videoId: string) => void;
}

export function ContentTab({
  dataset,
  selectedVideo,
  onSelectVideo,
}: ContentTabProps) {
  const {
    overview,
    contentTypeMix,
    trafficSources,
    playbackLocations,
    topContent,
    dataThroughDate,
  } = dataset;
  const retentionGradId = useId();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <KpiCard
          metric={{
            label: "Thumbnail impressions",
            value: formatCompactNumber(overview.impressions),
            sublabel: `Through ${dataThroughDate}`,
            badge: "Reporting API",
          }}
        />
        <KpiCard
          metric={{
            label: "Impressions CTR",
            value: `${overview.ctrPercent}%`,
            sublabel: "Channel reach report",
            badge: "Reporting API",
          }}
        />
        <KpiCard
          metric={{
            label: "Est. thumbnail clicks",
            value: formatCompactNumber(overview.estimatedThumbnailClicks),
            sublabel: "Impressions × CTR",
            badge: "Derived",
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Traffic sources
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              `insightTrafficSourceType` — ranked by share
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={trafficSources}
                layout="vertical"
                margin={{ top: 0, right: 16, left: 16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e4e4e7"
                  strokeOpacity={0.6}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tickFormatter={formatCompactNumber}
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={110}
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
                  dataKey="views"
                  name="Views"
                  fill="#3e63dd"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Format mix &amp; playback surfaces
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Views distribution by content type and player surface
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Content format (`creatorContentType`)
              </div>
              <div className="space-y-2">
                {contentTypeMix.map((item) => (
                  <div key={item.label} className="group">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {item.label}
                      </span>
                      <span className="font-mono tabular-nums text-zinc-500">
                        {formatCompactNumber(item.views)} ({item.sharePercent}%)
                      </span>
                    </div>
                    {/* Share bar: slim 3px rounded track along row bottom */}
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-[#3e63dd]"
                        style={{ width: `${item.sharePercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Playback surface (`insightPlaybackLocationType`)
              </div>
              <div className="grid grid-cols-2 gap-2">
                {playbackLocations.map((loc) => (
                  <div
                    key={loc.label}
                    className="rounded-lg border border-zinc-100 bg-zinc-50/70 p-2.5 dark:border-zinc-800/80 dark:bg-zinc-800/40"
                  >
                    <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {loc.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {loc.sharePercent}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedVideo && (
        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Audience retention curve
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                `audienceWatchRatio` by elapsed video time ratio
              </p>
            </div>
            <select
              aria-label="Select video for retention curve"
              value={selectedVideo.id}
              onChange={(e) => onSelectVideo(e.target.value)}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors focus:border-[#3e63dd] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              {topContent.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title}
                </option>
              ))}
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={selectedVideo.retentionCurve}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id={retentionGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3e63dd" stopOpacity={0.2} />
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
                  dataKey="elapsedPercent"
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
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
                  dataKey="audienceWatchRatio"
                  name="Audience retention (%)"
                  stroke="#3e63dd"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill={`url(#${retentionGradId})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <UnavailableMetricNotice
        title="Unavailable in YouTube API (Content)"
        items={[
          "Views and watch time that came directly from impressions",
          "Community Posts tab analytics",
        ]}
        guidance="Thumbnail impressions and CTR are sourced from YouTube Reporting API bulk reports (30-day backfill from job creation)."
      />
    </div>
  );
}

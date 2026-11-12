"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { YoutubeDashboardDataset } from "@/types/youtube/youtubeDashboard.type";
import { formatCompactNumber } from "@/utils/youtube/youtubeFormat.util";
import { UnavailableMetricNotice } from "@/features/youtubeDashboard/components/UnavailableMetricNotice";

interface AudienceTabProps {
  dataset: YoutubeDashboardDataset;
}

export function AudienceTab({ dataset }: AudienceTabProps) {
  const {
    dailySeries,
    subscribedSplit,
    ageGender,
    geographies,
    devices,
    dataThroughDate,
  } = dataset;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Subscribers gained vs lost
          </h2>
          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
            Daily churn (`subscribersGained`, `subscribersLost`) · Through{" "}
            {dataThroughDate}
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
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
                <Bar
                  dataKey="subscribersGained"
                  name="Gained"
                  fill="#3e63dd"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="subscribersLost"
                  name="Lost"
                  fill="#94a3b8"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Age &amp; gender distribution
          </h2>
          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
            `viewerPercentage` by `ageGroup` and `gender` (includes estimated
            13–17)
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ageGender}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e4e4e7"
                  strokeOpacity={0.6}
                  vertical={false}
                />
                <XAxis
                  dataKey="ageGroup"
                  tick={{ fontSize: 11, fill: "#71717a" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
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
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar
                  dataKey="female"
                  name="Female (%)"
                  fill="#3e63dd"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="male"
                  name="Male (%)"
                  fill="#94a3b8"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-3 text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Watch status (`subscribedStatus`)
          </h3>
          <div className="space-y-3">
            {subscribedSplit.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">
                    {item.label}
                  </span>
                  <span className="font-mono tabular-nums text-zinc-500">
                    {item.sharePercent}% ({formatCompactNumber(item.views)})
                  </span>
                </div>
                <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-[#3e63dd]"
                    style={{ width: `${item.sharePercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-3 text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Top geographies (`country`)
          </h3>
          <div className="space-y-3">
            {geographies.map((geo) => (
              <div key={geo.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-700 dark:text-zinc-300">
                    {geo.label}
                  </span>
                  <span className="font-mono font-medium tabular-nums text-zinc-950 dark:text-zinc-100">
                    {geo.sharePercent}%
                  </span>
                </div>
                <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-[#3e63dd]"
                    style={{ width: `${geo.sharePercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-3 text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Device type (`deviceType`)
          </h3>
          <div className="space-y-3">
            {devices.map((dev) => (
              <div key={dev.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-700 dark:text-zinc-300">
                    {dev.label}
                  </span>
                  <span className="font-mono font-medium tabular-nums text-zinc-950 dark:text-zinc-100">
                    {dev.sharePercent}%
                  </span>
                </div>
                <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-[#3e63dd]"
                    style={{ width: `${dev.sharePercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <UnavailableMetricNotice
        title="Unavailable in YouTube API (Audience)"
        items={[
          "Unique viewers & monthly audience (removed from API in 2016)",
          "New versus returning viewers (watch behavior)",
          "When your viewers are on YouTube",
        ]}
        guidance="Per PRD Appendix A.4, CoxistAi surfaces the subscriber vs non-subscriber split instead and never estimates unavailable audience metrics."
      />
    </div>
  );
}

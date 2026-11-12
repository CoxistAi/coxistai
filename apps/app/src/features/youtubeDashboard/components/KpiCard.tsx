import { formatDelta } from "@/utils/youtube/youtubeFormat.util";

export interface KpiMetric {
  label: string;
  value: string;
  sublabel: string;
  deltaPercent?: number;
  badge?: string;
}

interface KpiCardProps {
  metric: KpiMetric;
  isSelected?: boolean;
  onSelect?: () => void;
}

export function KpiCard({ metric, isSelected, onSelect }: KpiCardProps) {
  const isPositive = (metric.deltaPercent ?? 0) >= 0;

  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {metric.label}
        </span>
        {metric.badge ? (
          <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {metric.badge}
          </span>
        ) : typeof metric.deltaPercent === "number" ? (
          <span
            className={`font-mono text-xs font-semibold tabular-nums ${
              isPositive
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {formatDelta(metric.deltaPercent)}
          </span>
        ) : null}
      </div>
      <div className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50">
        {metric.value}
      </div>
      <p className="mt-1 truncate text-xs text-zinc-500 dark:text-zinc-400">
        {metric.sublabel}
      </p>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={`w-full rounded-xl border p-4 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3e63dd] ${
          isSelected
            ? "border-[#3e63dd]/50 bg-[#3e63dd]/[0.06] ring-1 ring-[#3e63dd]/25 dark:border-[#3e63dd]/60 dark:bg-[#3e63dd]/15"
            : "border-zinc-200/80 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
        }`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200/80 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      {content}
    </div>
  );
}

interface UnavailableMetricNoticeProps {
  title: string;
  items: string[];
  guidance: string;
}

export function UnavailableMetricNotice({
  title,
  items,
  guidance,
}: UnavailableMetricNoticeProps) {
  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50/80 p-4 dark:border-zinc-700 dark:bg-zinc-900/50">
      <div className="flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
        <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {title}
        </h3>
      </div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-600 dark:text-zinc-400">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
        {guidance}
      </p>
    </div>
  );
}

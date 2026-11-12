export function DashboardSkeleton() {
  return (
    <div className="flex min-h-screen w-full bg-zinc-50 dark:bg-zinc-950">
      <div className="hidden w-64 shrink-0 border-r border-zinc-200/80 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900 lg:flex lg:flex-col lg:justify-between">
        <div className="space-y-4">
          <div className="h-10 w-40 animate-pulse rounded-lg bg-zinc-200/70 dark:bg-zinc-800/70" />
          <div className="h-10 w-full animate-pulse rounded-lg bg-zinc-200/70 dark:bg-zinc-800/70" />
          <div className="h-44 w-full animate-pulse rounded-lg bg-zinc-200/70 dark:bg-zinc-800/70" />
        </div>
        <div className="h-36 w-full animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
      </div>
      <div className="mx-auto w-full max-w-[1440px] flex-1 space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <div className="h-20 w-full animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="h-28 animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
          <div className="h-28 animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
          <div className="h-28 animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
          <div className="h-28 animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
        </div>
        <div className="h-80 w-full animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />
      </div>
    </div>
  );
}

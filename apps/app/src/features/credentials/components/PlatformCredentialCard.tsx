"use client";

import type { PlatformCredentialItem } from "@/types/credentials/credentials.type";

interface PlatformCredentialCardProps {
  platform: PlatformCredentialItem;
  pillInput: string;
  pillError: string | null;
  connectionError?: string | null;
  isUpdating: boolean;
  onPillInputChange: (value: string) => void;
  onAddPill: () => void;
  onRemovePill: (pill: string) => void;
  onToggleConnection: () => void;
}

export function PlatformCredentialCard({
  platform,
  pillInput,
  pillError,
  connectionError,
  isUpdating,
  onPillInputChange,
  onAddPill,
  onRemovePill,
  onToggleConnection,
}: PlatformCredentialCardProps) {
  const isConnected = platform.status === "CONNECTED";
  const isNeedsReauth = platform.status === "NEEDS_REAUTH";

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white ${
                platform.id === "youtube"
                  ? "bg-red-600"
                  : platform.id === "instagram"
                    ? "bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600"
                    : "bg-blue-600"
              }`}
            >
              {platform.id === "youtube"
                ? "YT"
                : platform.id === "instagram"
                  ? "IG"
                  : "FB"}
            </span>
            <div>
              <div className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {platform.name}
              </div>
              <span className="text-[11px] text-zinc-400">{platform.badge}</span>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
              isConnected
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                : isNeedsReauth
                  ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                  : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isConnected
                  ? "bg-emerald-500"
                  : isNeedsReauth
                    ? "bg-rose-500"
                    : "bg-zinc-400"
              }`}
            />
            {isConnected
              ? "ACTIVE"
              : isNeedsReauth
                ? "NEEDS REAUTH"
                : "NOT CONNECTED"}
          </span>
        </div>

        <div className="mt-4 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800/80 dark:bg-zinc-950/60">
          <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
            {platform.accountName || "No connected account"}
          </div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
            {platform.accountHandle || "OAuth required"}
            {platform.lastSyncedAt && ` · Synced ${platform.lastSyncedAt}`}
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {platform.scopes.map((scope) => (
              <span
                key={scope}
                className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 ring-1 ring-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-800"
              >
                {scope}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {platform.notes}
        </p>

        {/* Identity pills per platform */}
        <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Identity Pills ({platform.identityPills.length}/5)
            </span>
            <span className="text-[10px] text-zinc-400">
              For tailored OKRs &amp; summaries
            </span>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {platform.identityPills.length === 0 ? (
              <span className="text-xs text-zinc-400">
                No identity pills set yet.
              </span>
            ) : (
              platform.identityPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {pill}
                  <button
                    type="button"
                    aria-label={`Remove ${pill}`}
                    onClick={() => onRemovePill(pill)}
                    className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    ×
                  </button>
                </span>
              ))
            )}
          </div>

          <div className="mt-2.5 flex items-center gap-1.5">
            <input
              type="text"
              value={pillInput}
              onChange={(e) => onPillInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onAddPill();
              }}
              placeholder={`+ Add ${platform.name.toLowerCase()} pill`}
              className="w-full rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#3e63dd] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="button"
              onClick={onAddPill}
              className="shrink-0 rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Add
            </button>
          </div>
          {pillError && (
            <span className="mt-1 block text-[11px] text-rose-600 dark:text-rose-400">
              {pillError}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
        {connectionError && (
          <p
            role="alert"
            className="mb-2 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
          >
            {connectionError}
          </p>
        )}
        <button
          type="button"
          disabled={isUpdating}
          onClick={onToggleConnection}
          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            isConnected
              ? "border border-zinc-200/80 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              : isNeedsReauth
                ? "bg-[#3e63dd] text-white hover:bg-[#3556c7]"
                : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          }`}
        >
          {isUpdating && (
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
          )}
          {isUpdating
            ? "Connecting..."
            : isConnected || isNeedsReauth
              ? "Reconnect Platform"
              : `Connect ${platform.name}`}
        </button>
      </div>
    </div>
  );
}

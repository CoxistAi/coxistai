"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarConfig {
  isOpen: boolean;
}

interface DashboardSidebarProps {
  config: SidebarConfig;
  onClose: () => void;
}

export function DashboardSidebar({
  config,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  const isYouTubeActive = pathname.startsWith("/youtube");
  const isCredentialsActive = pathname.startsWith("/credentials");

  return (
    <>
      {config.isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-zinc-950/30 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col justify-between border-r border-zinc-200/80 bg-white transition-transform duration-200 ease-out dark:border-zinc-800/80 dark:bg-zinc-900 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          config.isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6 overflow-y-auto p-4">
          <div className="flex items-center justify-between px-1">
            <Link
              href="/youtube/overview"
              className="flex items-center gap-2.5"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3e63dd] text-[11px] font-bold text-white">
                CX
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  CoxistAi
                </div>
                <div className="text-[11px] text-zinc-400">
                  Creator Monitor · v1
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 lg:hidden"
            >
              ✕
            </button>
          </div>

          <div className="rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                Free Trial
              </span>
              <span className="font-mono text-[11px] font-medium text-[#3e63dd]">
                11d left
              </span>
            </div>
          </div>

          <div>
            <div className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Platforms
            </div>
            <div className="space-y-0.5">
              <Link
                href="/youtube/overview"
                onClick={onClose}
                className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                  isYouTubeActive
                    ? "bg-[#3e63dd]/[0.07] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/15"
                    : "text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isYouTubeActive ? "bg-[#3e63dd]" : "bg-zinc-400"
                    }`}
                  />
                  YouTube
                </span>
                <span className="text-[10px] opacity-80">Connected</span>
              </Link>
              <div className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-zinc-400 dark:text-zinc-500">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  Instagram
                </span>
                <span className="text-[10px]">M2</span>
              </div>
              <div className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-zinc-400 dark:text-zinc-500">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  Facebook
                </span>
                <span className="text-[10px]">M3</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Settings &amp; Access
            </div>
            <div className="space-y-0.5">
              <Link
                href="/credentials"
                onClick={onClose}
                className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                  isCredentialsActive
                    ? "bg-[#3e63dd]/[0.07] text-[#3e63dd] ring-1 ring-[#3e63dd]/20 dark:bg-[#3e63dd]/15"
                    : "text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCredentialsActive ? "bg-[#3e63dd]" : "bg-zinc-400"
                    }`}
                  />
                  Credentials &amp; Pills
                </span>
                <span className="font-mono text-[10px] text-zinc-400">3</span>
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

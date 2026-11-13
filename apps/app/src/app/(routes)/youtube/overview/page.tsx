import { YoutubeDashboardView } from "@/features/youtubeDashboard/components/YoutubeDashboardView";

export default function YoutubeOverviewPage() {
  return (
    <div className="min-h-screen w-full bg-zinc-50/70 dark:bg-zinc-950">
      <YoutubeDashboardView currentTab="overview" />
    </div>
  );
}

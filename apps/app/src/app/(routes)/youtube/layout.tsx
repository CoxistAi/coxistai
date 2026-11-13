import { Suspense } from "react";
import { DashboardSkeleton } from "@/features/youtubeDashboard/components/DashboardSkeleton";

export default function YoutubeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<DashboardSkeleton />}>{children}</Suspense>;
}

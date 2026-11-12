export type DateRangeOption = 7 | 28 | 90;

export type ContentTypeFilter = "ALL" | "VIDEO" | "SHORT" | "LIVE";

export type DashboardTab =
  | "overview"
  | "content"
  | "audience"
  | "trends"
  | "goals";

export type GoalsSubTab = "kpi" | "okr";

export type OverviewMetricKey = "views" | "watchTimeHours" | "netSubscribers";

export type CredentialStatus = "ACTIVE" | "NEEDS_REAUTH";

export type MetricAvailability = "available" | "derived" | "unavailable";

export interface DailyMetricPoint {
  date: string;
  views: number;
  previousViews: number;
  engagedViews: number;
  watchTimeHours: number;
  previousWatchTimeHours: number;
  subscribersGained: number;
  subscribersLost: number;
  netSubscribers: number;
  previousNetSubscribers: number;
  likes: number;
  comments: number;
  shares: number;
  playlistAdds: number;
  impressions: number;
  ctrPercent: number;
  movingAvgViews: number;
}

export interface TopContentItem {
  id: string;
  title: string;
  contentType: Exclude<ContentTypeFilter, "ALL">;
  publishedAt: string;
  views: number;
  engagedViews: number;
  watchTimeHours: number;
  avgViewDurationSec: number;
  avgViewPercentage: number;
  likes: number;
  comments: number;
  shares: number;
  subscribersGained: number;
  impressions: number;
  ctrPercent: number;
  retentionCurve: RetentionPoint[];
}

export interface RetentionPoint {
  elapsedPercent: number;
  audienceWatchRatio: number;
  relativePerformance: number;
}

export interface BreakdownItem {
  label: string;
  views: number;
  watchTimeHours: number;
  sharePercent: number;
}

export interface AgeGenderPoint {
  ageGroup: string;
  female: number;
  male: number;
  other: number;
}

export interface DayOfWeekPoint {
  day: string;
  avgViews: number;
  uploads: number;
}

export interface OverviewSummary {
  views: number;
  viewsDeltaPercent: number;
  engagedViews: number;
  watchTimeHours: number;
  watchTimeDeltaPercent: number;
  netSubscribers: number;
  netSubscribersDeltaPercent: number;
  totalSubscribers: number;
  likes: number;
  comments: number;
  shares: number;
  playlistAdds: number;
  engagementRatePercent: number;
  avgViewsPerVideo: number;
  impressions: number;
  ctrPercent: number;
  estimatedThumbnailClicks: number;
}

export interface OkrSuggestion {
  id: string;
  objective: string;
  keyResults: {
    label: string;
    baseline: string;
    target: string;
    deadline: string;
  }[];
  status: "SUGGESTED" | "ACCEPTED" | "DISMISSED";
}

export interface KpiRowItem {
  id: string;
  name: string;
  source: string;
  baseline: string;
  current: string;
  target: string;
  progressPercent: number;
  deltaPercent: number;
  status: "ON_TRACK" | "WATCH" | "OFF_TRACK";
}

export interface YoutubeDashboardDataset {
  channelName: string;
  channelHandle: string;
  dataThroughDate: string;
  lastSyncedAt: string;
  timezoneLabel: string;
  identityPills: string[];
  overview: OverviewSummary;
  dailySeries: DailyMetricPoint[];
  topContent: TopContentItem[];
  contentTypeMix: BreakdownItem[];
  trafficSources: BreakdownItem[];
  playbackLocations: BreakdownItem[];
  subscribedSplit: BreakdownItem[];
  ageGender: AgeGenderPoint[];
  geographies: BreakdownItem[];
  devices: BreakdownItem[];
  dayOfWeekPattern: DayOfWeekPoint[];
  derivedTrends: {
    subscriberConversionPer1k: number;
    medianViewsPerVideo: number;
    meanViewsPerVideo: number;
    uploadCadencePerWeek: number;
    bestDay: { date: string; views: number };
    worstDay: { date: string; views: number };
  };
  weeklySummaryText: {
    whatChanged: string;
    bestContent: string;
    oneThingToWatch: string;
  };
  kpis: KpiRowItem[];
  okrs: OkrSuggestion[];
}

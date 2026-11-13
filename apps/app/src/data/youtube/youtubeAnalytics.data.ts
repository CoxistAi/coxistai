import type {
  ContentTypeFilter,
  DailyMetricPoint,
  DateRangeOption,
  TopContentItem,
  YoutubeDashboardDataset,
} from "@/types/youtube/youtubeDashboard.type";
import { formatCompactNumber } from "@/utils/youtube/youtubeFormat.util";

const TOP_CONTENT_FIXTURES: TopContentItem[] = [
  {
    id: "vid_1",
    title: "Sunday Family Biryani: 3-Generation Recipe Story",
    contentType: "VIDEO",
    publishedAt: "2026-10-28",
    views: 84200,
    engagedViews: 78900,
    watchTimeHours: 7420,
    avgViewDurationSec: 317,
    avgViewPercentage: 54.2,
    likes: 4920,
    comments: 412,
    shares: 685,
    subscribersGained: 940,
    impressions: 612000,
    ctrPercent: 8.4,
    retentionCurve: [
      { elapsedPercent: 0, audienceWatchRatio: 100, relativePerformance: 1.0 },
      { elapsedPercent: 10, audienceWatchRatio: 82, relativePerformance: 1.15 },
      { elapsedPercent: 25, audienceWatchRatio: 71, relativePerformance: 1.2 },
      { elapsedPercent: 50, audienceWatchRatio: 58, relativePerformance: 1.18 },
      { elapsedPercent: 75, audienceWatchRatio: 46, relativePerformance: 1.12 },
      { elapsedPercent: 100, audienceWatchRatio: 32, relativePerformance: 1.08 },
    ],
  },
  {
    id: "vid_2",
    title: "60-Second Crispy Garlic Chili Noodles #shorts",
    contentType: "SHORT",
    publishedAt: "2026-11-04",
    views: 196500,
    engagedViews: 134200,
    watchTimeHours: 1410,
    avgViewDurationSec: 38,
    avgViewPercentage: 92.5,
    likes: 11200,
    comments: 318,
    shares: 1940,
    subscribersGained: 780,
    impressions: 420000,
    ctrPercent: 6.1,
    retentionCurve: [
      { elapsedPercent: 0, audienceWatchRatio: 100, relativePerformance: 1.0 },
      { elapsedPercent: 20, audienceWatchRatio: 96, relativePerformance: 1.25 },
      { elapsedPercent: 50, audienceWatchRatio: 91, relativePerformance: 1.3 },
      { elapsedPercent: 80, audienceWatchRatio: 86, relativePerformance: 1.22 },
      { elapsedPercent: 100, audienceWatchRatio: 78, relativePerformance: 1.19 },
    ],
  },
  {
    id: "vid_3",
    title: "Weeknight Kitchen Reset + Kids Lunchbox Prep",
    contentType: "VIDEO",
    publishedAt: "2026-10-19",
    views: 51400,
    engagedViews: 47800,
    watchTimeHours: 4180,
    avgViewDurationSec: 292,
    avgViewPercentage: 49.8,
    likes: 2810,
    comments: 264,
    shares: 310,
    subscribersGained: 415,
    impressions: 485000,
    ctrPercent: 6.8,
    retentionCurve: [
      { elapsedPercent: 0, audienceWatchRatio: 100, relativePerformance: 1.0 },
      { elapsedPercent: 10, audienceWatchRatio: 76, relativePerformance: 1.02 },
      { elapsedPercent: 25, audienceWatchRatio: 62, relativePerformance: 1.05 },
      { elapsedPercent: 50, audienceWatchRatio: 48, relativePerformance: 0.99 },
      { elapsedPercent: 75, audienceWatchRatio: 37, relativePerformance: 0.96 },
      { elapsedPercent: 100, audienceWatchRatio: 24, relativePerformance: 0.95 },
    ],
  },
  {
    id: "vid_4",
    title: "Live Q&A: Cooking With Kids Without Stress",
    contentType: "LIVE",
    publishedAt: "2026-11-01",
    views: 18900,
    engagedViews: 17400,
    watchTimeHours: 3690,
    avgViewDurationSec: 702,
    avgViewPercentage: 36.4,
    likes: 1480,
    comments: 540,
    shares: 120,
    subscribersGained: 210,
    impressions: 164000,
    ctrPercent: 5.9,
    retentionCurve: [
      { elapsedPercent: 0, audienceWatchRatio: 100, relativePerformance: 1.0 },
      { elapsedPercent: 10, audienceWatchRatio: 68, relativePerformance: 0.98 },
      { elapsedPercent: 25, audienceWatchRatio: 51, relativePerformance: 1.01 },
      { elapsedPercent: 50, audienceWatchRatio: 39, relativePerformance: 1.04 },
      { elapsedPercent: 75, audienceWatchRatio: 29, relativePerformance: 1.02 },
      { elapsedPercent: 100, audienceWatchRatio: 19, relativePerformance: 0.99 },
    ],
  },
  {
    id: "vid_5",
    title: "3 Mistakes Ruining Your Cast Iron Skillet #shorts",
    contentType: "SHORT",
    publishedAt: "2026-10-24",
    views: 112400,
    engagedViews: 81200,
    watchTimeHours: 890,
    avgViewDurationSec: 34,
    avgViewPercentage: 88.1,
    likes: 6430,
    comments: 195,
    shares: 1120,
    subscribersGained: 430,
    impressions: 290000,
    ctrPercent: 5.7,
    retentionCurve: [
      { elapsedPercent: 0, audienceWatchRatio: 100, relativePerformance: 1.0 },
      { elapsedPercent: 25, audienceWatchRatio: 92, relativePerformance: 1.14 },
      { elapsedPercent: 50, audienceWatchRatio: 85, relativePerformance: 1.12 },
      { elapsedPercent: 75, audienceWatchRatio: 79, relativePerformance: 1.1 },
      { elapsedPercent: 100, audienceWatchRatio: 71, relativePerformance: 1.09 },
    ],
  },
];

function buildDailySeries(days: DateRangeOption, contentType: ContentTypeFilter): DailyMetricPoint[] {
  const typeMultiplier =
    contentType === "ALL"
      ? 1
      : contentType === "VIDEO"
        ? 0.44
        : contentType === "SHORT"
          ? 0.48
          : 0.08;

  const endDate = new Date("2026-11-09T00:00:00Z");
  const raw: Omit<DailyMetricPoint, "movingAvgViews">[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(endDate);
    d.setUTCDate(endDate.getUTCDate() - i);
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });

    const wave = Math.sin((days - i) * 0.42) * 0.22 + Math.cos((days - i) * 0.19) * 0.12;
    const spike = (days - i) % 9 === 0 ? 1.38 : 1;
    const baseViews = Math.round((13200 + (days - i) * 65) * (1 + wave) * spike * typeMultiplier);
    const previousViews = Math.round(baseViews * (0.86 + Math.sin(i * 0.3) * 0.06));
    const engagedViews =
      contentType === "SHORT"
        ? Math.round(baseViews * 0.69)
        : Math.round(baseViews * 0.91);
    const watchTimeHours =
      contentType === "SHORT"
        ? Math.round(baseViews * 0.008)
        : Math.round(baseViews * 0.068);
    const previousWatchTimeHours = Math.round(watchTimeHours * 0.9);
    const subscribersGained = Math.max(8, Math.round(baseViews * 0.0064));
    const subscribersLost = Math.max(2, Math.round(subscribersGained * 0.19));
    const netSubscribers = subscribersGained - subscribersLost;
    const previousNetSubscribers = Math.max(4, Math.round(netSubscribers * 0.87));
    const impressions = Math.round(baseViews * 6.4);
    const ctrPercent = Number((5.8 + (wave + 0.3) * 2.1).toFixed(1));

    raw.push({
      date: label,
      views: baseViews,
      previousViews,
      engagedViews,
      watchTimeHours,
      previousWatchTimeHours,
      subscribersGained,
      subscribersLost,
      netSubscribers,
      previousNetSubscribers,
      likes: Math.round(baseViews * 0.056),
      comments: Math.round(baseViews * 0.0042),
      shares: Math.round(baseViews * 0.0088),
      playlistAdds: Math.round(baseViews * 0.0031),
      impressions,
      ctrPercent,
    });
  }

  return raw.map((point, idx) => {
    const windowStart = Math.max(0, idx - 6);
    const slice = raw.slice(windowStart, idx + 1);
    const avg = Math.round(slice.reduce((sum, p) => sum + p.views, 0) / slice.length);
    return { ...point, movingAvgViews: avg };
  });
}

export function getYoutubeDashboardData(
  range: DateRangeOption,
  contentType: ContentTypeFilter,
): YoutubeDashboardDataset {
  const dailySeries = buildDailySeries(range, contentType);
  const filteredContent =
    contentType === "ALL"
      ? TOP_CONTENT_FIXTURES
      : TOP_CONTENT_FIXTURES.filter((item) => item.contentType === contentType);

  const views = dailySeries.reduce((s, d) => s + d.views, 0);
  const engagedViews = dailySeries.reduce((s, d) => s + d.engagedViews, 0);
  const watchTimeHours = dailySeries.reduce((s, d) => s + d.watchTimeHours, 0);
  const netSubscribers = dailySeries.reduce((s, d) => s + d.netSubscribers, 0);
  const likes = dailySeries.reduce((s, d) => s + d.likes, 0);
  const comments = dailySeries.reduce((s, d) => s + d.comments, 0);
  const shares = dailySeries.reduce((s, d) => s + d.shares, 0);
  const playlistAdds = dailySeries.reduce((s, d) => s + d.playlistAdds, 0);
  const impressions = dailySeries.reduce((s, d) => s + d.impressions, 0);
  const ctrPercent = Number(
    (dailySeries.reduce((s, d) => s + d.ctrPercent, 0) / dailySeries.length).toFixed(1),
  );
  const estimatedThumbnailClicks = Math.round(impressions * (ctrPercent / 100));
  const engagementRatePercent = views > 0 ? Number((((likes + comments + shares) / views) * 100).toFixed(2)) : 0;

  const sortedByViews = [...dailySeries].sort((a, b) => b.views - a.views);
  const bestDay = sortedByViews[0]
    ? { date: sortedByViews[0].date, views: sortedByViews[0].views }
    : { date: "-", views: 0 };
  const worstDay = sortedByViews[sortedByViews.length - 1]
    ? {
        date: sortedByViews[sortedByViews.length - 1].date,
        views: sortedByViews[sortedByViews.length - 1].views,
      }
    : { date: "-", views: 0 };

  const videoViewsList = filteredContent.map((v) => v.views).sort((a, b) => a - b);
  const medianViewsPerVideo =
    videoViewsList.length > 0
      ? videoViewsList[Math.floor(videoViewsList.length / 2)]
      : 0;
  const meanViewsPerVideo =
    videoViewsList.length > 0
      ? Math.round(videoViewsList.reduce((s, v) => s + v, 0) / videoViewsList.length)
      : 0;

  return {
    channelName: "Saffron & Hearth",
    channelHandle: "@saffronandhearth",
    dataThroughDate: "Nov 9, 2026",
    lastSyncedAt: "Today, 6:15 PM PT",
    timezoneLabel: "Pacific Time (PT)",
    identityPills: ["storytelling", "cooking", "family and kids"],
    overview: {
      views,
      viewsDeltaPercent: range === 7 ? 14.2 : range === 28 ? 11.8 : 19.4,
      engagedViews,
      watchTimeHours,
      watchTimeDeltaPercent: range === 7 ? 9.6 : range === 28 ? 8.4 : 15.1,
      netSubscribers,
      netSubscribersDeltaPercent: range === 7 ? 18.5 : range === 28 ? 12.3 : 22.0,
      totalSubscribers: 48600,
      likes,
      comments,
      shares,
      playlistAdds,
      engagementRatePercent,
      avgViewsPerVideo: meanViewsPerVideo,
      impressions,
      ctrPercent,
      estimatedThumbnailClicks,
    },
    dailySeries,
    topContent: filteredContent,
    contentTypeMix: [
      { label: "Shorts", views: Math.round(views * 0.48), watchTimeHours: Math.round(watchTimeHours * 0.14), sharePercent: 48 },
      { label: "Long-form Videos", views: Math.round(views * 0.44), watchTimeHours: Math.round(watchTimeHours * 0.72), sharePercent: 44 },
      { label: "Live Streams", views: Math.round(views * 0.08), watchTimeHours: Math.round(watchTimeHours * 0.14), sharePercent: 8 },
    ],
    trafficSources: [
      { label: "Browse features", views: Math.round(views * 0.34), watchTimeHours: Math.round(watchTimeHours * 0.38), sharePercent: 34 },
      { label: "Shorts feed", views: Math.round(views * 0.27), watchTimeHours: Math.round(watchTimeHours * 0.11), sharePercent: 27 },
      { label: "Suggested videos", views: Math.round(views * 0.19), watchTimeHours: Math.round(watchTimeHours * 0.26), sharePercent: 19 },
      { label: "YouTube search", views: Math.round(views * 0.13), watchTimeHours: Math.round(watchTimeHours * 0.17), sharePercent: 13 },
      { label: "External & Direct", views: Math.round(views * 0.07), watchTimeHours: Math.round(watchTimeHours * 0.08), sharePercent: 7 },
    ],
    playbackLocations: [
      { label: "YouTube watch page", views: Math.round(views * 0.61), watchTimeHours: Math.round(watchTimeHours * 0.79), sharePercent: 61 },
      { label: "Shorts feed", views: Math.round(views * 0.28), watchTimeHours: Math.round(watchTimeHours * 0.11), sharePercent: 28 },
      { label: "Channel page", views: Math.round(views * 0.07), watchTimeHours: Math.round(watchTimeHours * 0.06), sharePercent: 7 },
      { label: "Embedded external", views: Math.round(views * 0.04), watchTimeHours: Math.round(watchTimeHours * 0.04), sharePercent: 4 },
    ],
    subscribedSplit: [
      { label: "Not subscribed", views: Math.round(views * 0.66), watchTimeHours: Math.round(watchTimeHours * 0.54), sharePercent: 66 },
      { label: "Subscribed", views: Math.round(views * 0.34), watchTimeHours: Math.round(watchTimeHours * 0.46), sharePercent: 34 },
    ],
    ageGender: [
      { ageGroup: "13-17", female: 3.2, male: 2.1, other: 0.4 },
      { ageGroup: "18-24", female: 11.4, male: 7.8, other: 0.8 },
      { ageGroup: "25-34", female: 23.6, male: 15.2, other: 1.1 },
      { ageGroup: "35-44", female: 14.8, male: 9.4, other: 0.6 },
      { ageGroup: "45-54", female: 5.1, male: 3.1, other: 0.2 },
      { ageGroup: "55+", female: 0.8, male: 0.4, other: 0.0 },
    ],
    geographies: [
      { label: "United States", views: Math.round(views * 0.41), watchTimeHours: Math.round(watchTimeHours * 0.44), sharePercent: 41 },
      { label: "India", views: Math.round(views * 0.21), watchTimeHours: Math.round(watchTimeHours * 0.18), sharePercent: 21 },
      { label: "United Kingdom", views: Math.round(views * 0.11), watchTimeHours: Math.round(watchTimeHours * 0.12), sharePercent: 11 },
      { label: "Canada", views: Math.round(views * 0.09), watchTimeHours: Math.round(watchTimeHours * 0.1), sharePercent: 9 },
      { label: "Other regions", views: Math.round(views * 0.18), watchTimeHours: Math.round(watchTimeHours * 0.16), sharePercent: 18 },
    ],
    devices: [
      { label: "Mobile phone", views: Math.round(views * 0.64), watchTimeHours: Math.round(watchTimeHours * 0.49), sharePercent: 64 },
      { label: "TV", views: Math.round(views * 0.19), watchTimeHours: Math.round(watchTimeHours * 0.31), sharePercent: 19 },
      { label: "Desktop", views: Math.round(views * 0.13), watchTimeHours: Math.round(watchTimeHours * 0.15), sharePercent: 13 },
      { label: "Tablet", views: Math.round(views * 0.04), watchTimeHours: Math.round(watchTimeHours * 0.05), sharePercent: 4 },
    ],
    dayOfWeekPattern: [
      { day: "Mon", avgViews: 11800, uploads: 1 },
      { day: "Tue", avgViews: 12400, uploads: 0 },
      { day: "Wed", avgViews: 14900, uploads: 2 },
      { day: "Thu", avgViews: 13200, uploads: 1 },
      { day: "Fri", avgViews: 15800, uploads: 2 },
      { day: "Sat", avgViews: 18600, uploads: 1 },
      { day: "Sun", avgViews: 21400, uploads: 2 },
    ],
    derivedTrends: {
      subscriberConversionPer1k: views > 0 ? Number(((netSubscribers / views) * 1000).toFixed(2)) : 0,
      medianViewsPerVideo,
      meanViewsPerVideo,
      uploadCadencePerWeek: 2.3,
      bestDay,
      worstDay,
    },
    weeklySummaryText: {
      whatChanged:
        "Views rose +14.2% over the previous 7-day window, led by Sunday long-form storytelling and Friday Shorts.",
      bestContent:
        "\"Sunday Family Biryani: 3-Generation Recipe Story\" drove 7,420 watch hours with a 54.2% average view percentage.",
      oneThingToWatch:
        "Shorts first-frame views outpace engaged views by 31%. Keep tracking engaged views alongside headline Shorts views.",
    },
    kpis: [
      {
        id: "kpi_views",
        name: "Channel views (first-frame)",
        source: "Analytics API · views",
        baseline: formatCompactNumber(Math.round(views * 0.88)),
        current: formatCompactNumber(views),
        target: formatCompactNumber(Math.round(views * 1.1)),
        progressPercent: 86,
        deltaPercent: range === 7 ? 14.2 : range === 28 ? 11.8 : 19.4,
        status: "ON_TRACK",
      },
      {
        id: "kpi_watch_time",
        name: "Watch time (hours)",
        source: "Analytics API · estimatedMinutesWatched",
        baseline: formatCompactNumber(Math.round(watchTimeHours * 0.91)),
        current: formatCompactNumber(watchTimeHours),
        target: formatCompactNumber(Math.round(watchTimeHours * 1.12)),
        progressPercent: 81,
        deltaPercent: range === 7 ? 9.6 : range === 28 ? 8.4 : 15.1,
        status: "ON_TRACK",
      },
      {
        id: "kpi_ctr",
        name: "Thumbnail impressions CTR",
        source: "Reporting API · video_thumbnail_impressions_ctr",
        baseline: "5.8%",
        current: `${ctrPercent}%`,
        target: `${(ctrPercent + 0.8).toFixed(1)}%`,
        progressPercent: 74,
        deltaPercent: 4.2,
        status: "ON_TRACK",
      },
      {
        id: "kpi_sub_conv",
        name: "Subscriber conversion / 1K views",
        source: "Derived · netSubscribers / views × 1,000",
        baseline: "4.1",
        current: `${views > 0 ? Number(((netSubscribers / views) * 1000).toFixed(2)) : 0}`,
        target: "5.2",
        progressPercent: 68,
        deltaPercent: 6.4,
        status: "WATCH",
      },
      {
        id: "kpi_engagement",
        name: "Engagement rate",
        source: "Derived · (likes + comments + shares) / views",
        baseline: "6.4%",
        current: `${engagementRatePercent}%`,
        target: "7.5%",
        progressPercent: 79,
        deltaPercent: 3.1,
        status: "ON_TRACK",
      },
    ],
    okrs: [
      {
        id: "okr_1",
        objective: "Deepen long-form cooking storytelling watch time",
        status: "SUGGESTED",
        keyResults: [
          {
            label: "Lift average view duration on Videos",
            baseline: "5:04",
            target: "5:30",
            deadline: "Nov 30, 2026",
          },
          {
            label: "Increase thumbnail CTR via Reporting API",
            baseline: `${ctrPercent}%`,
            target: `${(ctrPercent + 0.8).toFixed(1)}%`,
            deadline: "Nov 30, 2026",
          },
        ],
      },
      {
        id: "okr_2",
        objective: "Convert Shorts viewers into long-form subscribers",
        status: "ACCEPTED",
        keyResults: [
          {
            label: "Subscriber conversion per 1,000 views",
            baseline: "4.4",
            target: "5.2",
            deadline: "Nov 30, 2026",
          },
        ],
      },
    ],
  };
}

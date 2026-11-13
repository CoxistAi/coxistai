"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { parseAsInteger, parseAsStringLiteral, useQueryState } from "nuqs";
import { getYoutubeDashboardData } from "@/data/youtube/youtubeAnalytics.data";
import type {
  ContentTypeFilter,
  CredentialStatus,
  DashboardTab,
  DateRangeOption,
  GoalsSubTab,
  OkrSuggestion,
} from "@/types/youtube/youtubeDashboard.type";
import { validateIdentityPill } from "@/utils/youtube/youtubeFormat.util";

const emptySubscribe = () => () => {};

const VALID_RANGES: DateRangeOption[] = [7, 28, 90];
const VALID_CONTENT_TYPES: ContentTypeFilter[] = [
  "ALL",
  "VIDEO",
  "SHORT",
  "LIVE",
];

const VALID_GOALS_SUBTABS: GoalsSubTab[] = ["kpi", "okr"];

export function useYoutubeDashboard(tab: DashboardTab) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  // URL state with nuqs for persistent query params across routes and refreshes
  const [rangeParam, setRangeParam] = useQueryState(
    "range",
    parseAsInteger.withDefault(28),
  );

  const [contentTypeParam, setContentTypeParam] = useQueryState(
    "type",
    parseAsStringLiteral(VALID_CONTENT_TYPES).withDefault("ALL"),
  );

  const [goalsSubTabParam, setGoalsSubTabParam] = useQueryState(
    "subtab",
    parseAsStringLiteral(VALID_GOALS_SUBTABS),
  );

  // When not on the goals tab, clear subtab from the URL
  useEffect(() => {
    if (tab !== "goals" && goalsSubTabParam !== null) {
      setGoalsSubTabParam(null);
    }
  }, [tab, goalsSubTabParam, setGoalsSubTabParam]);

  const dateRange: DateRangeOption = VALID_RANGES.includes(
    rangeParam as DateRangeOption,
  )
    ? (rangeParam as DateRangeOption)
    : 28;

  const contentType: ContentTypeFilter = contentTypeParam ?? "ALL";
  const goalsSubTab: GoalsSubTab = goalsSubTabParam ?? "kpi";

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [credentialStatus, setCredentialStatus] =
    useState<CredentialStatus>("ACTIVE");
  const [isUpdatingCredential, setIsUpdatingCredential] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState<string>("vid_1");
  const [pills, setPills] = useState<string[]>([
    "storytelling",
    "cooking",
    "family and kids",
  ]);
  const [pillInput, setPillInput] = useState("");
  const [pillError, setPillError] = useState<string | null>(null);
  const [okrStatusMap, setOkrStatusMap] = useState<
    Record<string, OkrSuggestion["status"]>
  >({});

  const baseDataset = useMemo(
    () => getYoutubeDashboardData(dateRange, contentType),
    [dateRange, contentType],
  );

  const dataset = useMemo(() => {
    const mergedOkrs = baseDataset.okrs.map((okr) => ({
      ...okr,
      status: okrStatusMap[okr.id] ?? okr.status,
    }));
    return {
      ...baseDataset,
      identityPills: pills,
      okrs: mergedOkrs,
    };
  }, [baseDataset, okrStatusMap, pills]);

  const selectedVideo = useMemo(() => {
    return (
      dataset.topContent.find((v) => v.id === selectedVideoId) ??
      dataset.topContent[0] ??
      null
    );
  }, [dataset.topContent, selectedVideoId]);

  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing]);

  const handleAddPill = useCallback(() => {
    const result = validateIdentityPill(pillInput, pills);
    if (!result.ok) {
      setPillError(result.error);
      return;
    }
    setPills((prev) => [...prev, result.value]);
    setPillInput("");
    setPillError(null);
  }, [pillInput, pills]);

  const handleRemovePill = useCallback((pill: string) => {
    setPills((prev) => prev.filter((item) => item !== pill));
    setPillError(null);
  }, []);

  const handleUpdateOkrStatus = useCallback(
    (id: string, status: OkrSuggestion["status"]) => {
      setOkrStatusMap((prev) => ({ ...prev, [id]: status }));
    },
    [],
  );

  const handleToggleCredential = useCallback(async () => {
    if (isUpdatingCredential) return;
    setIsUpdatingCredential(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCredentialStatus((prev) =>
        prev === "ACTIVE" ? "NEEDS_REAUTH" : "ACTIVE",
      );
    } finally {
      setIsUpdatingCredential(false);
    }
  }, [isUpdatingCredential]);

  const handleSetDateRange = useCallback(
    (newRange: DateRangeOption) => {
      setRangeParam(newRange);
    },
    [setRangeParam],
  );

  const handleSetContentType = useCallback(
    (newType: ContentTypeFilter) => {
      setContentTypeParam(newType);
    },
    [setContentTypeParam],
  );

  const handleSetGoalsSubTab = useCallback(
    (newSubTab: GoalsSubTab) => {
      setGoalsSubTabParam(newSubTab);
    },
    [setGoalsSubTabParam],
  );

  return {
    mounted,
    activeTab: tab,
    goalsSubTab,
    setGoalsSubTab: handleSetGoalsSubTab,
    sidebarOpen,
    setSidebarOpen,
    credentialStatus,
    isUpdatingCredential,
    handleToggleCredential,
    dateRange,
    setDateRange: handleSetDateRange,
    contentType,
    setContentType: handleSetContentType,
    isRefreshing,
    handleRefresh,
    dataset,
    selectedVideo,
    setSelectedVideoId,
    pillInput,
    setPillInput,
    pillError,
    handleAddPill,
    handleRemovePill,
    handleUpdateOkrStatus,
  };
}

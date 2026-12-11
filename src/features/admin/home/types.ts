import type { ReactNode } from "react";

import type {
  AnalyticsRange,
  AnalyticsTotals,
  ContentOverview,
  RecentVisitor,
  TimelinePoint,
  VisitorJourney,
} from "@/server/analytics/types";

export type HomeSearchParams = Record<string, string | string[] | undefined>;

export type AdminHomePageProps = {
  searchParams: Promise<HomeSearchParams>;
};

export type HomeQuery = {
  range: AnalyticsRange;
  visitorId: string | null;
};

export type ChangeTone = "up" | "down" | "flat" | "new";

export type Change = {
  label: string;
  tone: ChangeTone;
};

export type PageInfo = {
  label: string;
  locale: string;
};

export type RangeFilterProps = {
  active: AnalyticsRange;
  visitorId: string | null;
};

export type StatCardsProps = {
  totals: AnalyticsTotals;
};

export type ViewsChartProps = {
  points: TimelinePoint[];
  hourly: boolean;
};

export type RankListItem = {
  key: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  views: number;
  visitors: number;
};

export type RankListProps = {
  title: string;
  items: RankListItem[];
  emptyText: string;
};

export type RecentVisitorsProps = {
  visitors: RecentVisitor[];
  range: AnalyticsRange;
  activeId: string | null;
};

export type VisitorJourneyProps = {
  journey: VisitorJourney | null;
  range: AnalyticsRange;
};

export type ContentOverviewProps = {
  overview: ContentOverview;
};

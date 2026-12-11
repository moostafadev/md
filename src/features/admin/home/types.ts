import type { ReactNode } from "react";

import type {
  FaqClicks,
  PipelineSummary,
  ReadPostStat,
  TicketStats,
} from "@/server/analytics/content-types";
import type {
  AnalyticsRange,
  AnalyticsTotals,
  ContentOverview,
  RecentVisitor,
  TimelinePoint,
  VisitorJourney,
  WeeklyHeatmap,
} from "@/server/analytics/types";
import type { AdminTicket } from "@/server/tickets/types";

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

export type SplitTone = "primary" | "info" | "success" | "warning";

export type SplitSegment = {
  key: string;
  label: string;
  hint?: string;
  detail?: string;
  value: number;
  tone: SplitTone;
};

export type HeatmapPeak = {
  day: number;
  hour: number;
  views: number;
};

export type RangeFilterProps = {
  active: AnalyticsRange;
  visitorId: string | null;
};

export type ExportButtonProps = {
  range: AnalyticsRange;
};

export type StatCardsProps = {
  totals: AnalyticsTotals;
};

export type OnlineStatCardProps = {
  initial: number;
};

export type ViewsChartProps = {
  points: TimelinePoint[];
  hourly: boolean;
};

export type SplitCardProps = {
  title: string;
  description?: string;
  segments: SplitSegment[];
  unit: string;
  emptyText: string;
};

export type TrafficHeatmapProps = {
  heatmap: WeeklyHeatmap;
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
  unit?: string;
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

export type TopReadPostsProps = {
  posts: ReadPostStat[];
};

export type TopFaqsProps = {
  faqs: FaqClicks;
};

export type ContentPipelineProps = {
  pipeline: PipelineSummary;
};

export type ConversionCardProps = {
  tickets: TicketStats;
  visitors: number;
  previousVisitors: number;
};

export type RecentTicketsProps = {
  tickets: AdminTicket[];
};

export type OpenTicketButtonProps = {
  ticket: AdminTicket;
};

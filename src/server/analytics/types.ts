export type DeviceType = "mobile" | "tablet" | "desktop";

export type UserAgentInfo = {
  device: DeviceType;
  browser: string | null;
  os: string | null;
};

export type GeoInfo = {
  country: string | null;
  city: string | null;
};

export type PageViewInput = UserAgentInfo &
  GeoInfo & {
    visitorId: string;
    sessionId: string;
    path: string;
    locale: string;
    referrer: string | null;
  };

export type AnalyticsRange = 1 | 7 | 30 | 90;

export type AnalyticsWindow = {
  since: Date;
  until: Date;
  previousSince: Date;
};

export type AnalyticsTotals = {
  views: number;
  previousViews: number;
  visitors: number;
  previousVisitors: number;
  sessions: number;
  online: number;
};

export type TimelinePoint = {
  key: string;
  views: number;
  visitors: number;
  previousKey: string | null;
  previousViews: number;
  previousVisitors: number;
};

export type RankedItem = {
  key: string;
  views: number;
  visitors: number;
};

export type AudienceSplit = {
  newVisitors: number;
  returningVisitors: number;
};

export type WeeklyHeatmap = number[][];

export type RecentVisitor = {
  visitorId: string;
  country: string | null;
  city: string | null;
  device: DeviceType;
  browser: string | null;
  os: string | null;
  lastPath: string;
  views: number;
  sessions: number;
  firstSeen: string;
  lastSeen: string;
};

export type DashboardAnalytics = {
  totals: AnalyticsTotals;
  hourly: boolean;
  timeline: TimelinePoint[];
  audience: AudienceSplit;
  heatmap: WeeklyHeatmap;
  pages: RankedItem[];
  entryPages: RankedItem[];
  locales: RankedItem[];
  countries: RankedItem[];
  devices: RankedItem[];
  browsers: RankedItem[];
  referrers: RankedItem[];
  recentVisitors: RecentVisitor[];
};

export type VisitorView = {
  id: string;
  path: string;
  referrer: string | null;
  country: string | null;
  city: string | null;
  device: DeviceType;
  browser: string | null;
  os: string | null;
  createdAt: string;
};

export type VisitorJourney = {
  visitorId: string;
  total: number;
  firstSeen: string;
  views: VisitorView[];
};

export type ContentOverview = {
  services: number;
  products: number;
  projects: number;
  posts: number;
  newTickets: number;
  totalTickets: number;
};

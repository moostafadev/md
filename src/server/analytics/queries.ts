import type { PageView, Prisma } from "@prisma/client";

import { prisma } from "@/server/db/prisma";

import { buildBucketKeys } from "./buckets";
import {
  ANALYTICS_TIME_ZONE,
  HEATMAP_DAYS,
  HEATMAP_HOURS,
  ONLINE_WINDOW_MS,
  PAGE_VIEW_COLLECTION,
  RECENT_VISITORS_LIMIT,
  TOP_ITEMS_LIMIT,
  VISITOR_JOURNEY_LIMIT,
} from "./constants";
import type {
  AnalyticsRange,
  AnalyticsWindow,
  AudienceSplit,
  DashboardAnalytics,
  DeviceType,
  RankedItem,
  RecentVisitor,
  TimelinePoint,
  VisitorJourney,
  VisitorView,
  WeeklyHeatmap,
} from "./types";

type RawRow = Record<string, unknown>;

type BucketStats = {
  views: number;
  visitors: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;

function toNumber(value: unknown): number {
  if (typeof value === "number") return value;

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const raw = record.$numberInt ?? record.$numberLong ?? record.$numberDouble;

    if (raw !== undefined) return Number(raw);
  }

  return 0;
}

function toIso(value: unknown): string {
  if (typeof value === "string") return value;
  if (value instanceof Date) return value.toISOString();

  if (value && typeof value === "object" && "$date" in value) {
    const date = (value as { $date: unknown }).$date;

    if (typeof date === "string") return date;

    return new Date(toNumber(date)).toISOString();
  }

  return new Date(0).toISOString();
}

const toText = (value: unknown) =>
  typeof value === "string" && value ? value : null;

const toDevice = (value: unknown): DeviceType =>
  value === "mobile" || value === "tablet" ? value : "desktop";

const toDateValue = (date: Date) => ({ $date: date.toISOString() });

function dateMatch(since: Date, until?: Date) {
  return {
    createdAt: {
      $gte: toDateValue(since),
      ...(until ? { $lt: toDateValue(until) } : {}),
    },
  };
}

async function aggregate(pipeline: Prisma.InputJsonValue[]) {
  const result = await prisma.pageView.aggregateRaw({ pipeline });

  return (Array.isArray(result) ? result : []) as RawRow[];
}

function rankStages(groupKey: Prisma.InputJsonValue): Prisma.InputJsonValue[] {
  return [
    {
      $group: {
        _id: groupKey,
        views: { $sum: 1 },
        visitors: { $addToSet: "$visitorId" },
      },
    },
    { $project: { views: 1, visitors: { $size: "$visitors" } } },
    { $sort: { views: -1 } },
    { $limit: TOP_ITEMS_LIMIT },
  ];
}

function toRankedItems(rows: RawRow[]): RankedItem[] {
  return rows.map((row) => ({
    key: toText(row._id) ?? "",
    views: toNumber(row.views),
    visitors: toNumber(row.visitors),
  }));
}

async function countDistinct(
  field: "visitorId" | "sessionId",
  since: Date,
  until?: Date,
) {
  const rows = await aggregate([
    { $match: dateMatch(since, until) },
    { $group: { _id: `$${field}` } },
    { $count: "total" },
  ]);

  return toNumber(rows[0]?.total);
}

async function getBucketStats(
  since: Date,
  until: Date,
  hourly: boolean,
): Promise<Map<string, BucketStats>> {
  const rows = await aggregate([
    { $match: dateMatch(since, until) },
    {
      $group: {
        _id: {
          $dateToString: {
            format: hourly ? "%Y-%m-%dT%H" : "%Y-%m-%d",
            date: "$createdAt",
            timezone: ANALYTICS_TIME_ZONE,
          },
        },
        views: { $sum: 1 },
        visitors: { $addToSet: "$visitorId" },
      },
    },
    { $project: { views: 1, visitors: { $size: "$visitors" } } },
  ]);

  return new Map(
    rows.map((row) => [
      String(row._id),
      { views: toNumber(row.views), visitors: toNumber(row.visitors) },
    ]),
  );
}

async function getTimeline(
  window: AnalyticsWindow,
  hourly: boolean,
): Promise<TimelinePoint[]> {
  const [current, previous] = await Promise.all([
    getBucketStats(window.since, window.until, hourly),
    getBucketStats(window.previousSince, window.since, hourly),
  ]);

  const previousKeys = buildBucketKeys(
    window.previousSince,
    window.since,
    hourly,
  );

  return buildBucketKeys(window.since, window.until, hourly).map(
    (key, index) => {
      const previousKey = previousKeys[index] ?? null;
      const now = current.get(key);
      const before = previousKey ? previous.get(previousKey) : undefined;

      return {
        key,
        views: now?.views ?? 0,
        visitors: now?.visitors ?? 0,
        previousKey,
        previousViews: before?.views ?? 0,
        previousVisitors: before?.visitors ?? 0,
      };
    },
  );
}

async function getTopItems(field: string, since: Date): Promise<RankedItem[]> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
    ...rankStages({ $ifNull: [`$${field}`, ""] }),
  ]);

  return toRankedItems(rows);
}

async function getEntryPages(since: Date): Promise<RankedItem[]> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
    { $sort: { createdAt: 1 } },
    {
      $group: {
        _id: "$sessionId",
        path: { $first: "$path" },
        visitorId: { $first: "$visitorId" },
      },
    },
    ...rankStages({ $ifNull: ["$path", ""] }),
  ]);

  return toRankedItems(rows);
}

async function getAudience(since: Date): Promise<AudienceSplit> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
    { $group: { _id: "$visitorId" } },
    {
      $lookup: {
        from: PAGE_VIEW_COLLECTION,
        localField: "_id",
        foreignField: "visitorId",
        pipeline: [
          { $match: { createdAt: { $lt: toDateValue(since) } } },
          { $limit: 1 },
          { $project: { _id: 1 } },
        ],
        as: "earlier",
      },
    },
    {
      $group: {
        _id: { $gt: [{ $size: "$earlier" }, 0] },
        total: { $sum: 1 },
      },
    },
  ]);

  const count = (returning: boolean) =>
    toNumber(rows.find((row) => row._id === returning)?.total);

  return { newVisitors: count(false), returningVisitors: count(true) };
}

async function getHeatmap(since: Date): Promise<WeeklyHeatmap> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
    {
      $group: {
        _id: {
          day: {
            $dayOfWeek: { date: "$createdAt", timezone: ANALYTICS_TIME_ZONE },
          },
          hour: {
            $hour: { date: "$createdAt", timezone: ANALYTICS_TIME_ZONE },
          },
        },
        views: { $sum: 1 },
      },
    },
  ]);

  const matrix: WeeklyHeatmap = Array.from({ length: HEATMAP_DAYS }, () =>
    Array.from({ length: HEATMAP_HOURS }, () => 0),
  );

  for (const row of rows) {
    const id = row._id as RawRow | null;
    const cells = matrix[toNumber(id?.day) - 1];
    const hour = toNumber(id?.hour);

    if (cells && hour >= 0 && hour < HEATMAP_HOURS) {
      cells[hour] = toNumber(row.views);
    }
  }

  return matrix;
}

async function getRecentVisitors(since: Date): Promise<RecentVisitor[]> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: "$visitorId",
        views: { $sum: 1 },
        sessions: { $addToSet: "$sessionId" },
        lastSeen: { $first: "$createdAt" },
        firstSeen: { $last: "$createdAt" },
        lastPath: { $first: "$path" },
        country: { $first: "$country" },
        city: { $first: "$city" },
        device: { $first: "$device" },
        browser: { $first: "$browser" },
        os: { $first: "$os" },
      },
    },
    {
      $project: {
        views: 1,
        sessions: { $size: "$sessions" },
        lastSeen: 1,
        firstSeen: 1,
        lastPath: 1,
        country: 1,
        city: 1,
        device: 1,
        browser: 1,
        os: 1,
      },
    },
    { $sort: { lastSeen: -1 } },
    { $limit: RECENT_VISITORS_LIMIT },
  ]);

  return rows.map((row) => ({
    visitorId: String(row._id),
    country: toText(row.country),
    city: toText(row.city),
    device: toDevice(row.device),
    browser: toText(row.browser),
    os: toText(row.os),
    lastPath: toText(row.lastPath) ?? "/",
    views: toNumber(row.views),
    sessions: toNumber(row.sessions),
    firstSeen: toIso(row.firstSeen),
    lastSeen: toIso(row.lastSeen),
  }));
}

function getWindow(range: AnalyticsRange): AnalyticsWindow {
  const until = new Date();

  return {
    since: new Date(until.getTime() - range * DAY_MS),
    until,
    previousSince: new Date(until.getTime() - 2 * range * DAY_MS),
  };
}

export async function getDashboardAnalytics(
  range: AnalyticsRange,
): Promise<DashboardAnalytics> {
  const window = getWindow(range);
  const { since, previousSince, until } = window;
  const hourly = range === 1;
  const onlineSince = new Date(until.getTime() - ONLINE_WINDOW_MS);

  const [
    views,
    previousViews,
    visitors,
    previousVisitors,
    sessions,
    online,
    timeline,
    audience,
    heatmap,
    pages,
    entryPages,
    locales,
    countries,
    devices,
    browsers,
    referrers,
    recentVisitors,
  ] = await Promise.all([
    prisma.pageView.count({ where: { createdAt: { gte: since } } }),
    prisma.pageView.count({
      where: { createdAt: { gte: previousSince, lt: since } },
    }),
    countDistinct("visitorId", since),
    countDistinct("visitorId", previousSince, since),
    countDistinct("sessionId", since),
    countDistinct("visitorId", onlineSince),
    getTimeline(window, hourly),
    getAudience(since),
    getHeatmap(since),
    getTopItems("path", since),
    getEntryPages(since),
    getTopItems("locale", since),
    getTopItems("country", since),
    getTopItems("device", since),
    getTopItems("browser", since),
    getTopItems("referrer", since),
    getRecentVisitors(since),
  ]);

  return {
    totals: {
      views,
      previousViews,
      visitors,
      previousVisitors,
      sessions,
      online,
    },
    hourly,
    timeline,
    audience,
    heatmap,
    pages,
    entryPages,
    locales,
    countries,
    devices,
    browsers,
    referrers,
    recentVisitors,
  };
}

function toVisitorView(record: PageView): VisitorView {
  return {
    id: record.id,
    path: record.path,
    referrer: record.referrer,
    country: record.country,
    city: record.city,
    device: toDevice(record.device),
    browser: record.browser,
    os: record.os,
    createdAt: record.createdAt.toISOString(),
  };
}

export async function getVisitorJourney(
  visitorId: string,
): Promise<VisitorJourney | null> {
  const [records, total, first] = await Promise.all([
    prisma.pageView.findMany({
      where: { visitorId },
      orderBy: { createdAt: "desc" },
      take: VISITOR_JOURNEY_LIMIT,
    }),
    prisma.pageView.count({ where: { visitorId } }),
    prisma.pageView.findFirst({
      where: { visitorId },
      orderBy: { createdAt: "asc" },
      select: { createdAt: true },
    }),
  ]);

  if (records.length === 0) return null;

  const firstSeen =
    first?.createdAt ?? records[records.length - 1]?.createdAt ?? new Date();

  return {
    visitorId,
    total,
    firstSeen: firstSeen.toISOString(),
    views: records.map(toVisitorView),
  };
}

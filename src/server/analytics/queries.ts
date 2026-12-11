import type { PageView, Prisma } from "@prisma/client";

import { prisma } from "@/server/db/prisma";

import { buildBucketKeys } from "./buckets";
import {
  ANALYTICS_TIME_ZONE,
  ONLINE_WINDOW_MS,
  RECENT_VISITORS_LIMIT,
  TOP_ITEMS_LIMIT,
  VISITOR_JOURNEY_LIMIT,
} from "./constants";
import type {
  AnalyticsRange,
  DashboardAnalytics,
  DeviceType,
  RankedItem,
  RecentVisitor,
  TimelinePoint,
  VisitorJourney,
  VisitorView,
} from "./types";

type RawRow = Record<string, unknown>;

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

function dateMatch(since: Date, until?: Date) {
  return {
    createdAt: {
      $gte: { $date: since.toISOString() },
      ...(until ? { $lt: { $date: until.toISOString() } } : {}),
    },
  };
}

async function aggregate(pipeline: Prisma.InputJsonValue[]) {
  const result = await prisma.pageView.aggregateRaw({ pipeline });

  return (Array.isArray(result) ? result : []) as RawRow[];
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

async function getTimeline(
  since: Date,
  until: Date,
  hourly: boolean,
): Promise<TimelinePoint[]> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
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

  const byKey = new Map(rows.map((row) => [String(row._id), row]));

  return buildBucketKeys(since, until, hourly).map((key) => {
    const row = byKey.get(key);

    return {
      key,
      views: toNumber(row?.views),
      visitors: toNumber(row?.visitors),
    };
  });
}

async function getTopItems(field: string, since: Date): Promise<RankedItem[]> {
  const rows = await aggregate([
    { $match: dateMatch(since) },
    {
      $group: {
        _id: { $ifNull: [`$${field}`, ""] },
        views: { $sum: 1 },
        visitors: { $addToSet: "$visitorId" },
      },
    },
    { $project: { views: 1, visitors: { $size: "$visitors" } } },
    { $sort: { views: -1 } },
    { $limit: TOP_ITEMS_LIMIT },
  ]);

  return rows.map((row) => ({
    key: toText(row._id) ?? "",
    views: toNumber(row.views),
    visitors: toNumber(row.visitors),
  }));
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

export async function getDashboardAnalytics(
  range: AnalyticsRange,
): Promise<DashboardAnalytics> {
  const now = new Date();
  const hourly = range === 1;
  const since = new Date(now.getTime() - range * DAY_MS);
  const previousSince = new Date(now.getTime() - 2 * range * DAY_MS);
  const onlineSince = new Date(now.getTime() - ONLINE_WINDOW_MS);

  const [
    views,
    previousViews,
    visitors,
    previousVisitors,
    sessions,
    online,
    timeline,
    pages,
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
    getTimeline(since, now, hourly),
    getTopItems("path", since),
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
    pages,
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

import type { Prisma } from "@prisma/client";

import { prisma } from "@/server/db/prisma";
import { toAdminTicket } from "@/server/tickets/mappers";

import { TOP_ITEMS_LIMIT } from "./constants";
import type {
  DashboardContent,
  FaqClicks,
  PipelineSummary,
  ReadPostStat,
  TicketStats,
} from "./content-types";
import type { AnalyticsRange } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

const PIPELINE_LIMIT = 5;

const RECENT_TICKETS_LIMIT = 5;

async function getTopPosts(): Promise<ReadPostStat[]> {
  const stats = await prisma.postReadStat.findMany({
    where: { seconds: { gt: 0 } },
    orderBy: { seconds: "desc" },
    take: TOP_ITEMS_LIMIT * 2,
    select: { postId: true, seconds: true, sessions: true },
  });

  if (stats.length === 0) return [];

  const posts = await prisma.post.findMany({
    where: { id: { in: stats.map((stat) => stat.postId) } },
    select: { id: true, titleAr: true },
  });

  const titles = new Map(posts.map((post) => [post.id, post.titleAr]));

  return stats
    .flatMap((stat) => {
      const title = titles.get(stat.postId);

      if (!title) return [];

      return [
        {
          postId: stat.postId,
          title,
          seconds: stat.seconds,
          sessions: stat.sessions,
          averageSeconds: stat.sessions > 0 ? stat.seconds / stat.sessions : 0,
        },
      ];
    })
    .slice(0, TOP_ITEMS_LIMIT);
}

async function getTopFaqs(): Promise<FaqClicks> {
  const [records, sum] = await Promise.all([
    prisma.faq.findMany({
      where: { clicks: { gt: 0 } },
      orderBy: { clicks: "desc" },
      take: TOP_ITEMS_LIMIT,
      select: { id: true, questionAr: true, clicks: true, active: true },
    }),
    prisma.faq.aggregate({ _sum: { clicks: true } }),
  ]);

  return {
    total: sum._sum.clicks ?? 0,
    items: records.map((record) => ({
      id: record.id,
      question: record.questionAr,
      clicks: record.clicks,
      active: record.active,
    })),
  };
}

async function getPipeline(): Promise<PipelineSummary> {
  const now = new Date();

  const scheduledWhere: Prisma.PostWhereInput = {
    status: "SCHEDULED",
    OR: [{ publishedAt: null }, { publishedAt: { gt: now } }],
  };

  const draftWhere: Prisma.PostWhereInput = { status: "DRAFT" };

  const [scheduledCount, draftCount, scheduled, drafts] = await Promise.all([
    prisma.post.count({ where: scheduledWhere }),
    prisma.post.count({ where: draftWhere }),
    prisma.post.findMany({
      where: scheduledWhere,
      orderBy: { publishedAt: "asc" },
      take: PIPELINE_LIMIT,
      select: { id: true, titleAr: true, publishedAt: true },
    }),
    prisma.post.findMany({
      where: draftWhere,
      orderBy: { updatedAt: "desc" },
      take: PIPELINE_LIMIT,
      select: { id: true, titleAr: true, updatedAt: true },
    }),
  ]);

  return {
    scheduledCount,
    draftCount,
    scheduled: scheduled.map((post) => ({
      id: post.id,
      title: post.titleAr,
      date: post.publishedAt?.toISOString() ?? null,
    })),
    drafts: drafts.map((post) => ({
      id: post.id,
      title: post.titleAr,
      date: post.updatedAt.toISOString(),
    })),
  };
}

async function getTicketStats(range: AnalyticsRange): Promise<TicketStats> {
  const now = Date.now();
  const since = new Date(now - range * DAY_MS);
  const previousSince = new Date(now - 2 * range * DAY_MS);
  const current = { createdAt: { gte: since } };

  const [total, previousTotal, customers, companies, services, products] =
    await Promise.all([
      prisma.ticket.count({ where: current }),
      prisma.ticket.count({
        where: { createdAt: { gte: previousSince, lt: since } },
      }),
      prisma.ticket.count({ where: { ...current, clientType: "CUSTOMER" } }),
      prisma.ticket.count({ where: { ...current, clientType: "COMPANY" } }),
      prisma.ticket.count({
        where: { ...current, clientType: "CUSTOMER", interest: "SERVICE" },
      }),
      prisma.ticket.count({
        where: { ...current, clientType: "CUSTOMER", interest: "PRODUCT" },
      }),
    ]);

  return { total, previousTotal, customers, companies, services, products };
}

async function getRecentTickets() {
  const records = await prisma.ticket.findMany({
    orderBy: { createdAt: "desc" },
    take: RECENT_TICKETS_LIMIT,
  });

  return records.map(toAdminTicket);
}

export async function getDashboardContent(
  range: AnalyticsRange,
): Promise<DashboardContent> {
  const [topPosts, topFaqs, pipeline, recentTickets, tickets] =
    await Promise.all([
      getTopPosts(),
      getTopFaqs(),
      getPipeline(),
      getRecentTickets(),
      getTicketStats(range),
    ]);

  return { topPosts, topFaqs, pipeline, recentTickets, tickets };
}

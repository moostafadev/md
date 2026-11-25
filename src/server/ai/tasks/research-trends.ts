import { createHash, randomUUID } from "node:crypto";

import { TREND_RESEARCH_MODE } from "@/server/blog/ai-settings";
import { prisma } from "@/server/db/prisma";

import { AiError } from "../errors";
import { researchTrendsWithTavilyAndGeminiFilter } from "../providers/trend-research";

function getResearchDate() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value]),
  );

  return `${values.year}-${values.month}-${values.day}`;
}

async function getCompletedResearch(dayKey: string) {
  const record = await prisma.blogTrendResearch.findUnique({
    where: { dayKey },
  });

  if (!record?.completedAt || !record.researchId) return null;
  if (record.sourceProvider !== TREND_RESEARCH_MODE) return null;

  const ideas = await prisma.blogTrendIdea.findMany({
    where: { researchId: record.researchId },
    orderBy: { position: "asc" },
  });

  if (ideas.length === 0) return null;

  return {
    researchId: record.researchId,
    createdAt: record.completedAt.toISOString(),
    count: ideas.length,
    cached: true,
  };
}

async function acquireDailyLock(dayKey: string, lockToken: string) {
  try {
    await prisma.blogTrendResearch.create({
      data: { dayKey, lockToken, sourceProvider: TREND_RESEARCH_MODE },
    });
    return true;
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? error.code
        : undefined;

    if (code !== "P2002") throw error;
  }

  const existing = await prisma.blogTrendResearch.findUnique({
    where: { dayKey },
  });

  if (!existing) return false;

  if (existing.completedAt) {
    const existingResultCount =
      existing.sourceProvider === TREND_RESEARCH_MODE && existing.researchId
        ? await prisma.blogTrendIdea.count({
            where: { researchId: existing.researchId },
          })
        : 0;

    if (existingResultCount > 0) return false;

    const reset = await prisma.blogTrendResearch.updateMany({
      where: {
        dayKey,
        lockToken: existing.lockToken,
        completedAt: existing.completedAt,
      },
      data: {
        lockToken,
        researchId: null,
        count: 0,
        sourceProvider: TREND_RESEARCH_MODE,
        lockedAt: new Date(),
        completedAt: null,
      },
    });

    return reset.count === 1;
  }

  const takeover = await prisma.blogTrendResearch.updateMany({
    where: {
      dayKey,
      lockToken: existing.lockToken,
    },
    data: {
      lockToken,
      sourceProvider: TREND_RESEARCH_MODE,
      lockedAt: new Date(),
    },
  });

  return takeover.count === 1;
}

async function releaseLock(dayKey: string, lockToken: string) {
  try {
    await prisma.blogTrendResearch.deleteMany({
      where: { dayKey, lockToken },
    });
  } catch (error) {
    console.error("Failed to release blog trend research lock", error);
  }
}

export async function researchBlogTrends(searchFocus?: string) {
  const researchDate = getResearchDate();
  const normalizedFocus = searchFocus?.trim().replace(/\s+/g, " ");
  const focusHash = normalizedFocus
    ? createHash("sha256")
        .update(normalizedFocus.toLowerCase())
        .digest("hex")
    : null;
  const dayKey = focusHash ? `${researchDate}:${focusHash}` : researchDate;
  const cached = await getCompletedResearch(dayKey);

  if (cached) return cached;

  const lockToken = randomUUID();
  const acquired = await acquireDailyLock(dayKey, lockToken);

  if (!acquired) {
    const latest = await getCompletedResearch(dayKey);
    if (latest) return latest;

    throw new AiError("inProgress");
  }

  try {
    const results = await researchTrendsWithTavilyAndGeminiFilter(
      researchDate,
      normalizedFocus,
    );

    if (results.length === 0) {
      throw new AiError("invalid");
    }

    const researchId = randomUUID();

    await prisma.blogTrendIdea.createMany({
      data: results.map((result, position) => ({
        titleAr: result.title ?? "",
        titleEn: result.title ?? "",
        summaryAr: result.content ?? "",
        summaryEn: "",
        sources: [
          {
            title: result.title ?? "",
            uri: result.url,
            score: result.score ?? null,
          },
        ],
        researchId,
        position,
      })),
    });

    const completedAt = new Date();
    const updated = await prisma.blogTrendResearch.updateMany({
      where: { dayKey, lockToken },
      data: {
        lockToken: randomUUID(),
        researchId,
        count: results.length,
        sourceProvider: TREND_RESEARCH_MODE,
        completedAt,
      },
    });

    if (updated.count !== 1) {
      await prisma.blogTrendIdea.deleteMany({ where: { researchId } });
      throw new AiError("inProgress");
    }

    return {
      researchId,
      createdAt: completedAt.toISOString(),
      count: results.length,
      cached: false,
    };
  } catch (error) {
    await releaseLock(dayKey, lockToken);

    throw error;
  }
}

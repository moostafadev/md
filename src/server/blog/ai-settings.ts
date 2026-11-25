import { prisma } from "@/server/db/prisma";

export const AUTHOR_STYLE_KEY = "author";
export const TREND_RESEARCH_MODE = "tavily-openrouter-filter-v1";

export async function getAuthorStyle() {
  const settings = await prisma.blogAiSettings.findUnique({
    where: { key: AUTHOR_STYLE_KEY },
    select: { style: true, samples: true },
  });

  return settings ?? { style: "", samples: [] };
}

export async function saveAuthorStyle(input: {
  style: string;
  samples: string[];
}) {
  return prisma.blogAiSettings.upsert({
    where: { key: AUTHOR_STYLE_KEY },
    create: { key: AUTHOR_STYLE_KEY, ...input },
    update: input,
    select: { style: true, samples: true },
  });
}

export async function getBlogTrendIdeas(limit = 30, researchId?: string) {
  const latestResearch = researchId
    ? null
    : await prisma.blogTrendResearch.findFirst({
        where: {
          sourceProvider: TREND_RESEARCH_MODE,
          completedAt: { not: null },
          researchId: { not: null },
        },
        orderBy: { completedAt: "desc" },
        select: { researchId: true },
      });
  const targetResearchId = researchId ?? latestResearch?.researchId;

  if (!targetResearchId) return [];

  return prisma.blogTrendIdea.findMany({
    where: { researchId: targetResearchId },
    orderBy: { position: "asc" },
    take: limit,
  });
}

export async function getBlogTrendIdea(id: string) {
  if (!/^[a-f\d]{24}$/i.test(id)) return null;

  return prisma.blogTrendIdea.findUnique({ where: { id } });
}

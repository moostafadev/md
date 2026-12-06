import type { Prisma } from "@prisma/client";
import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/server/db/prisma";
import type { Locale } from "@/shared/i18n/config";

import { BLOG_TAG, MOST_READ_POOL_FACTOR } from "./constants";
import { toPublicCard, toPublicTerm } from "./mappers";
import { CARD_SELECT, TERM_SELECT } from "./selects";
import { loadCategoryTerms, publishedWhere, resolveFilter } from "./shared";
import type {
  PostsPageQuery,
  PublicBlogHero,
  PublicCategoryCount,
  PublicPostCard,
  PublicPostsPage,
} from "./types";

const NEWEST_FIRST = [
  { publishedAt: "desc" },
  { id: "desc" },
] satisfies Prisma.PostOrderByWithRelationInput[];

export async function getPublicPostsPage(
  locale: Locale,
  { categorySlug, offset, limit }: PostsPageQuery,
): Promise<PublicPostsPage> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const clauses = await resolveFilter(categorySlug ? { categorySlug } : {});

  if (!clauses) return { posts: [], hasMore: false };

  const records = await prisma.post.findMany({
    where: { AND: [publishedWhere(), ...clauses] },
    orderBy: NEWEST_FIRST,
    skip: offset,
    take: limit + 1,
    select: CARD_SELECT,
  });

  const hasMore = records.length > limit;
  const page = hasMore ? records.slice(0, limit) : records;
  const terms = await loadCategoryTerms(page);

  return {
    posts: page.map((record) => toPublicCard(record, locale, terms)),
    hasMore,
  };
}

export async function getBlogHero(
  locale: Locale,
  latestCount: number,
): Promise<PublicBlogHero> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const featuredRecord =
    (await prisma.post.findFirst({
      where: { AND: [publishedWhere(), { featured: true }] },
      orderBy: NEWEST_FIRST,
      select: CARD_SELECT,
    })) ??
    (await prisma.post.findFirst({
      where: publishedWhere(),
      orderBy: NEWEST_FIRST,
      select: CARD_SELECT,
    }));

  if (!featuredRecord) return { featured: null, latest: [] };

  const latestRecords = await prisma.post.findMany({
    where: { AND: [publishedWhere(), { id: { not: featuredRecord.id } }] },
    orderBy: NEWEST_FIRST,
    take: latestCount,
    select: CARD_SELECT,
  });

  const records = [featuredRecord, ...latestRecords];
  const terms = await loadCategoryTerms(records);
  const [featured, ...latest] = records.map((record) =>
    toPublicCard(record, locale, terms),
  );

  return { featured, latest };
}

export async function getMostReadPosts(
  locale: Locale,
  limit: number,
): Promise<PublicPostCard[]> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const stats = await prisma.postReadStat.findMany({
    where: { seconds: { gt: 0 } },
    orderBy: { seconds: "desc" },
    take: limit * MOST_READ_POOL_FACTOR,
    select: { postId: true },
  });

  const ids = stats.map((stat) => stat.postId);

  const ranked =
    ids.length > 0
      ? await prisma.post.findMany({
          where: { AND: [publishedWhere(), { id: { in: ids } }] },
          select: CARD_SELECT,
        })
      : [];

  const rank = new Map(ids.map((id, index) => [id, index]));

  const top = ranked
    .sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0))
    .slice(0, limit);

  const missing = limit - top.length;

  const filler =
    missing > 0
      ? await prisma.post.findMany({
          where: {
            AND: [
              publishedWhere(),
              { id: { notIn: top.map((record) => record.id) } },
            ],
          },
          orderBy: NEWEST_FIRST,
          take: missing,
          select: CARD_SELECT,
        })
      : [];

  const records = [...top, ...filler];
  const terms = await loadCategoryTerms(records);

  return records.map((record) => toPublicCard(record, locale, terms));
}

export async function getPublicCategoryCounts(
  locale: Locale,
): Promise<PublicCategoryCount[]> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const [categories, groups] = await Promise.all([
    prisma.blogTerm.findMany({
      where: { kind: "CATEGORY", active: true },
      orderBy: { createdAt: "asc" },
      select: TERM_SELECT,
    }),
    prisma.post.groupBy({
      by: ["categoryId"],
      where: publishedWhere(),
      _count: { _all: true },
    }),
  ]);

  const counts = new Map<string, number>();

  for (const group of groups) {
    if (group.categoryId) counts.set(group.categoryId, group._count._all);
  }

  return categories.flatMap((category) => {
    const count = counts.get(category.id) ?? 0;

    return count > 0 ? [{ ...toPublicTerm(category, locale), count }] : [];
  });
}

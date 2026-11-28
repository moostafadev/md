import { cacheLife, cacheTag } from "next/cache";
import type { Prisma } from "@prisma/client";

import { isObjectId } from "@/server/db/object-id";
import { prisma } from "@/server/db/prisma";
import type { TermKind } from "@/shared/blog/constants";
import type { Locale } from "@/shared/i18n/config";

import { BLOG_TAG } from "./constants";
import {
  toAdminPost,
  toAdminSummary,
  toAdminTerm,
  toPublicCard,
  toPublicPost,
  toPublicTerm,
} from "./mappers";
import { CARD_SELECT, SUMMARY_SELECT, TERM_SELECT } from "./selects";
import {
  loadCategoryTerms,
  loadTerms,
  publishedWhere,
  resolveFilter,
} from "./shared";
import type {
  AdminPost,
  AdminPostSummary,
  AdminTerm,
  PostFilter,
  PublicPostCard,
  PublicPostLookup,
  PublicTerm,
} from "./types";

function slugWhere(locale: Locale, slug: string): Prisma.PostWhereInput {
  return locale === "ar" ? { slugAr: slug } : { slugEn: slug };
}

export async function getPublicPosts(
  locale: Locale,
  filter: PostFilter = {},
  limit?: number,
): Promise<PublicPostCard[]> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const clauses = await resolveFilter(filter);

  if (!clauses) return [];

  const records = await prisma.post.findMany({
    where: { AND: [publishedWhere(), ...clauses] },
    orderBy: { publishedAt: "desc" },
    ...(limit !== undefined ? { take: limit } : {}),
    select: CARD_SELECT,
  });

  const terms = await loadCategoryTerms(records);

  return records.map((record) => toPublicCard(record, locale, terms));
}

export async function getPublicPost(
  locale: Locale,
  slug: string,
): Promise<PublicPostLookup | null> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const record = await prisma.post.findFirst({
    where: { AND: [publishedWhere(), slugWhere(locale, slug)] },
  });

  if (record) {
    const terms = await loadTerms([
      ...(record.categoryId ? [record.categoryId] : []),
      ...record.tagIds,
    ]);

    return { kind: "post", post: toPublicPost(record, locale, terms) };
  }

  const other = await prisma.post.findFirst({
    where: {
      AND: [publishedWhere(), slugWhere(locale === "ar" ? "en" : "ar", slug)],
    },
    select: { slugAr: true, slugEn: true },
  });

  if (!other) return null;

  return {
    kind: "redirect",
    slug: locale === "ar" ? other.slugAr : other.slugEn,
  };
}

export async function getRelatedPosts(
  locale: Locale,
  postId: string,
): Promise<PublicPostCard[]> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const current = await prisma.post.findUnique({
    where: { id: postId },
    select: { categoryId: true, tagIds: true },
  });

  if (!current) return [];

  const related: Prisma.PostWhereInput[] = [
    ...(current.categoryId ? [{ categoryId: current.categoryId }] : []),
    ...(current.tagIds.length > 0
      ? [{ tagIds: { hasSome: current.tagIds } }]
      : []),
  ];

  const records = await prisma.post.findMany({
    where: {
      AND: [
        publishedWhere(),
        { id: { not: postId } },
        ...(related.length > 0 ? [{ OR: related }] : []),
      ],
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select: CARD_SELECT,
  });

  const terms = await loadCategoryTerms(records);

  return records.map((record) => toPublicCard(record, locale, terms));
}

export async function getPublicCategories(
  locale: Locale,
): Promise<PublicTerm[]> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const records = await prisma.blogTerm.findMany({
    where: { kind: "CATEGORY", active: true },
    orderBy: { createdAt: "asc" },
    select: TERM_SELECT,
  });

  return records.map((record) => toPublicTerm(record, locale));
}

export async function getPublicTerm(
  locale: Locale,
  kind: TermKind,
  slug: string,
): Promise<PublicTerm | null> {
  "use cache";

  cacheLife("hours");
  cacheTag(BLOG_TAG);

  const record = await prisma.blogTerm.findFirst({
    where: { kind, slug, active: true },
    select: TERM_SELECT,
  });

  return record ? toPublicTerm(record, locale) : null;
}

export async function getAdminPosts(): Promise<AdminPostSummary[]> {
  const [records, categories] = await Promise.all([
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      select: SUMMARY_SELECT,
    }),
    prisma.blogTerm.findMany({
      where: { kind: "CATEGORY" },
      select: { id: true, titleAr: true },
    }),
  ]);

  const titles = new Map(categories.map((item) => [item.id, item.titleAr]));

  return records.map((record) => toAdminSummary(record, titles));
}

export async function getAdminPost(id: string): Promise<AdminPost | null> {
  if (!isObjectId(id)) return null;

  const record = await prisma.post.findUnique({ where: { id } });

  return record ? toAdminPost(record) : null;
}

export async function getAdminTerms(kind: TermKind): Promise<AdminTerm[]> {
  const records = await prisma.blogTerm.findMany({
    where: { kind },
    orderBy: { createdAt: "asc" },
  });

  return records.map(toAdminTerm);
}

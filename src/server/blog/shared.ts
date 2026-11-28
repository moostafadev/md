import type { Prisma } from "@prisma/client";

import { prisma } from "@/server/db/prisma";

import { TERM_SELECT } from "./selects";
import type { PostFilter, TermSource } from "./types";

export function publishedWhere(): Prisma.PostWhereInput {
  return {
    OR: [
      { status: "PUBLISHED" },
      { status: "SCHEDULED", publishedAt: { lte: new Date() } },
    ],
  };
}

export async function loadTerms(ids: string[]) {
  const unique = [...new Set(ids)];

  if (unique.length === 0) return new Map<string, TermSource>();

  const records = await prisma.blogTerm.findMany({
    where: { id: { in: unique }, active: true },
    select: TERM_SELECT,
  });

  return new Map(records.map((record) => [record.id, record]));
}

export function loadCategoryTerms(records: { categoryId: string | null }[]) {
  return loadTerms(
    records.flatMap((record) => (record.categoryId ? [record.categoryId] : [])),
  );
}

export async function resolveFilter(filter: PostFilter) {
  const clauses: Prisma.PostWhereInput[] = [];

  if (filter.categorySlug) {
    const term = await prisma.blogTerm.findFirst({
      where: { kind: "CATEGORY", slug: filter.categorySlug, active: true },
      select: { id: true },
    });

    if (!term) return null;

    clauses.push({ categoryId: term.id });
  }

  if (filter.tagSlug) {
    const term = await prisma.blogTerm.findFirst({
      where: { kind: "TAG", slug: filter.tagSlug, active: true },
      select: { id: true },
    });

    if (!term) return null;

    clauses.push({ tagIds: { has: term.id } });
  }

  return clauses;
}

import { prisma } from "@/server/db/prisma";
import type { TermKind } from "@/shared/blog/constants";
import type { TermInput } from "@/shared/blog/schema";

import type { MutationResult } from "./types";

export async function createTerm(
  kind: TermKind,
  input: TermInput,
): Promise<MutationResult> {
  const taken = await prisma.blogTerm.findFirst({
    where: { kind, slug: input.slug },
    select: { id: true },
  });

  if (taken) return "slugTaken";

  await prisma.blogTerm.create({ data: { kind, ...input } });

  return "ok";
}

export async function updateTerm(
  id: string,
  input: TermInput,
): Promise<MutationResult> {
  const existing = await prisma.blogTerm.findUnique({
    where: { id },
    select: { kind: true },
  });

  if (!existing) return "notFound";

  const taken = await prisma.blogTerm.findFirst({
    where: { kind: existing.kind, slug: input.slug, NOT: { id } },
    select: { id: true },
  });

  if (taken) return "slugTaken";

  await prisma.blogTerm.update({ where: { id }, data: input });

  return "ok";
}

export async function deleteTerm(id: string): Promise<MutationResult> {
  const existing = await prisma.blogTerm.findUnique({
    where: { id },
    select: { kind: true },
  });

  if (!existing) return "notFound";

  await prisma.blogTerm.delete({ where: { id } });

  if (existing.kind === "CATEGORY") {
    await prisma.post.updateMany({
      where: { categoryId: id },
      data: { categoryId: null },
    });

    return "ok";
  }

  const posts = await prisma.post.findMany({
    where: { tagIds: { has: id } },
    select: { id: true, tagIds: true },
  });

  await Promise.all(
    posts.map((post) =>
      prisma.post.update({
        where: { id: post.id },
        data: { tagIds: post.tagIds.filter((tagId) => tagId !== id) },
      }),
    ),
  );

  return "ok";
}

"use server";

import { requireSession } from "@/server/auth/session";
import { createTerm, deleteTerm, updateTerm } from "@/server/blog/taxonomy";
import { isObjectId } from "@/server/db/object-id";
import { TERM_KINDS } from "@/shared/blog/constants";
import type { TermKind } from "@/shared/blog/constants";
import { termSchema } from "@/shared/blog/schema";

import { BLOG_CONTENT } from "../content";
import { execute, failure } from "../execute";
import type { TermActionResult } from "../types";

const errors = BLOG_CONTENT.taxonomy.errors;

function run(task: Parameters<typeof execute>[0]): Promise<TermActionResult> {
  return execute(task, errors);
}

export async function createTermAction(
  kind: TermKind,
  input: unknown,
): Promise<TermActionResult> {
  await requireSession();

  if (!TERM_KINDS.includes(kind)) return failure(errors.notFound);

  const parsed = termSchema.safeParse(input);

  if (!parsed.success) return failure(errors.invalid);

  return run(() => createTerm(kind, parsed.data));
}

export async function updateTermAction(
  id: string,
  input: unknown,
): Promise<TermActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  const parsed = termSchema.safeParse(input);

  if (!parsed.success) return failure(errors.invalid);

  return run(() => updateTerm(id, parsed.data));
}

export async function deleteTermAction(id: string): Promise<TermActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return run(() => deleteTerm(id));
}

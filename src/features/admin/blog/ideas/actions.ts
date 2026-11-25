"use server";

import { z } from "zod";

import { requireSession } from "@/server/auth/session";
import {
  getAuthorStyle,
  getBlogTrendIdeas,
  saveAuthorStyle,
} from "@/server/blog/ai-settings";
import { AiError, researchBlogTrends } from "@/server/ai";
import { authorStyleSchema } from "@/shared/ai/schema";

import { AI_CONTENT } from "../ai/content";
import { TREND_IDEAS_CONTENT } from "./content";
import type { IdeaItem, IdeaRefreshResult } from "./types";

const searchFocusSchema = z.string().trim().max(200).optional();

function toIdeaItem(
  idea: Awaited<ReturnType<typeof getBlogTrendIdeas>>[number],
): IdeaItem {
  return {
    id: idea.id,
    title: idea.titleAr,
    content: idea.summaryAr,
    url: idea.sources[0]?.uri ?? "",
    score: idea.sources[0]?.score ?? null,
    createdAt: idea.createdAt.toISOString(),
  };
}

export async function refreshIdeasAction(
  input?: unknown,
): Promise<
  { ok: true; data: IdeaRefreshResult } | { ok: false; message: string }
> {
  await requireSession();

  const parsedFocus = searchFocusSchema.safeParse(input);
  if (!parsedFocus.success) {
    return { ok: false, message: TREND_IDEAS_CONTENT.searchFocusInvalid };
  }

  try {
    const result = await researchBlogTrends(parsedFocus.data || undefined);
    const ideas = await getBlogTrendIdeas(30, result.researchId);

    return {
      ok: true,
      data: {
        ideas: ideas.map(toIdeaItem),
        createdAt: result.createdAt,
        count: result.count,
        cached: result.cached,
      },
    };
  } catch (error) {
    if (!(error instanceof AiError)) {
      console.error("Blog trend research failed", error);
    }

    const message =
      error instanceof AiError
        ? AI_CONTENT.errors[error.code]
        : TREND_IDEAS_CONTENT.researchFailed;

    return { ok: false, message };
  }
}

export async function saveAuthorStyleAction(input: unknown) {
  await requireSession();

  const parsed = authorStyleSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false as const, message: AI_CONTENT.errors.input };
  }

  try {
    const settings = await saveAuthorStyle(parsed.data);

    return { ok: true as const, data: settings };
  } catch {
    return {
      ok: false as const,
      message: TREND_IDEAS_CONTENT.authorStyle.saveFailed,
    };
  }
}

export async function getAuthorStyleAction() {
  await requireSession();

  try {
    return { ok: true as const, data: await getAuthorStyle() };
  } catch {
    return {
      ok: false as const,
      message: TREND_IDEAS_CONTENT.authorStyle.saveFailed,
    };
  }
}

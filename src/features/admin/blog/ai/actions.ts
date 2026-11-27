"use server";

import { requireSession } from "@/server/auth/session";
import {
  AiError,
  generateArticle,
  generateSeo,
  rewriteText,
  suggestImages,
  suggestMeta,
  translateArticle,
} from "@/server/ai";
import type {
  GeneratedArticle,
  ImageSuggestion,
  MetaSuggestion,
  RewriteResult,
  SeoSuggestion,
  TranslatedArticle,
} from "@/server/ai";
import {
  articleContextSchema,
  generateInputSchema,
  imagesInputSchema,
  rewriteInputSchema,
  translateInputSchema,
} from "@/shared/ai/schema";
import type {
  ArticleContextInput,
  GenerateInput,
  ImagesInput,
  RewriteInput,
  TranslateInput,
} from "@/shared/ai/schema";

import { AI_CONTENT } from "./content";
import type { AiResult } from "./types";

const errors = AI_CONTENT.errors;

const invalidInput = { ok: false, message: errors.input } as const;

async function run<T>(task: () => Promise<T>): Promise<AiResult<T>> {
  try {
    return { ok: true, data: await task() };
  } catch (error) {
    const code = error instanceof AiError ? error.code : "failed";

    console.error("AI task failed", {
      code,
      message: error instanceof Error ? error.message : String(error),
    });

    return { ok: false, message: errors[code] };
  }
}

export async function generateArticleAction(
  input: GenerateInput,
): Promise<AiResult<GeneratedArticle>> {
  await requireSession();

  const parsed = generateInputSchema.safeParse(input);

  if (!parsed.success) return invalidInput;

  return run(() => generateArticle(parsed.data));
}

export async function translateArticleAction(
  input: TranslateInput,
): Promise<AiResult<TranslatedArticle>> {
  await requireSession();

  const parsed = translateInputSchema.safeParse(input);

  if (!parsed.success) return invalidInput;

  return run(() => translateArticle(parsed.data));
}

export async function generateSeoAction(
  input: ArticleContextInput,
): Promise<AiResult<SeoSuggestion>> {
  await requireSession();

  const parsed = articleContextSchema.safeParse(input);

  if (!parsed.success) return invalidInput;

  return run(() => generateSeo(parsed.data));
}

export async function suggestMetaAction(
  input: ArticleContextInput,
): Promise<AiResult<MetaSuggestion>> {
  await requireSession();

  const parsed = articleContextSchema.safeParse(input);

  if (!parsed.success) return invalidInput;

  return run(() => suggestMeta(parsed.data));
}

export async function suggestImagesAction(
  input: ImagesInput,
): Promise<AiResult<ImageSuggestion[]>> {
  await requireSession();

  const parsed = imagesInputSchema.safeParse(input);

  if (!parsed.success) return invalidInput;

  return run(() => suggestImages(parsed.data));
}

export async function rewriteTextAction(
  input: RewriteInput,
): Promise<AiResult<RewriteResult>> {
  await requireSession();

  const parsed = rewriteInputSchema.safeParse(input);

  if (!parsed.success) return invalidInput;

  return run(() => rewriteText(parsed.data));
}

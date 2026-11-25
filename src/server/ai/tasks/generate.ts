import { randomUUID } from "node:crypto";

import { getAuthorStyle } from "@/server/blog/ai-settings";
import type { GenerateInput } from "@/shared/ai/schema";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import { slugify } from "@/shared/blog/slug";

import { AiError } from "../errors";
import { buildGeneratePrompt, buildSystem } from "../prompts";
import { requestJson } from "../request";
import { sanitizeBlocks } from "../sanitize";
import { articleOutputSchema } from "../schemas";
import { loadTerms, pickCategory, pickTags } from "../terms";
import { fitText, toKeywords } from "../text";
import type { GeneratedArticle } from "../types";

export async function generateArticle(
  input: GenerateInput,
): Promise<GeneratedArticle> {
  const [{ categories, tags }, authorStyle] = await Promise.all([
    loadTerms(),
    getAuthorStyle(),
  ]);

  const style = [
    authorStyle.style,
    ...authorStyle.samples.map(
      (sample, index) => `Writing sample ${index + 1}:\n${sample}`,
    ),
  ]
    .filter(Boolean)
    .join("\n\n");

  const variationSeed = randomUUID();

  const raw = await requestJson(
    {
      system: buildSystem(style),
      prompt: buildGeneratePrompt(input, categories, tags, variationSeed),
      temperature: 0.95,
      timeoutMs: 180_000,
      maxOutputTokens: {
        short: 20000,
        medium: 30000,
        long: 40000,
      }[input.length],
      model: input.length === "long" ? "longArticle" : "article",
    },
    articleOutputSchema,
  );

  const contentAr = sanitizeBlocks(raw.contentAr);
  const contentEn = sanitizeBlocks(raw.contentEn);
  const titleAr = fitText(raw.titleAr, BLOG_LIMITS.title);
  const titleEn = fitText(raw.titleEn, BLOG_LIMITS.title);

  if (
    !titleAr ||
    !titleEn ||
    contentAr.length === 0 ||
    contentEn.length === 0
  ) {
    throw new AiError("invalid");
  }

  return {
    titleAr,
    titleEn,
    slugAr: slugify(titleAr),
    slugEn: slugify(titleEn),
    excerptAr: fitText(raw.excerptAr, BLOG_LIMITS.excerpt),
    excerptEn: fitText(raw.excerptEn, BLOG_LIMITS.excerpt),
    seoTitleAr: fitText(raw.seoTitleAr, BLOG_LIMITS.seoTitle),
    seoTitleEn: fitText(raw.seoTitleEn, BLOG_LIMITS.seoTitle),
    seoDescriptionAr: fitText(raw.seoDescriptionAr, BLOG_LIMITS.seoDescription),
    seoDescriptionEn: fitText(raw.seoDescriptionEn, BLOG_LIMITS.seoDescription),
    keywordsAr: toKeywords(raw.keywordsAr),
    keywordsEn: toKeywords(raw.keywordsEn),
    categoryId: pickCategory(raw.categoryId, categories),
    tagIds: pickTags(raw.tagIds, tags),
    contentAr,
    contentEn,
  };
}

import type { ArticleContextInput } from "@/shared/ai/schema";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import { buildSeoPrompt, buildSystem } from "../prompts";
import { requestJson } from "../request";
import { seoOutputSchema } from "../schemas";
import { fitText, toKeywords, toPlainText } from "../text";
import type { SeoSuggestion } from "../types";

export async function generateSeo(
  input: ArticleContextInput,
): Promise<SeoSuggestion> {
  const raw = await requestJson(
    {
      system: buildSystem(),
      prompt: buildSeoPrompt({
        titleAr: input.titleAr,
        titleEn: input.titleEn,
        textAr: toPlainText(input.contentAr),
        textEn: toPlainText(input.contentEn),
      }),
      temperature: 0.4,
      maxOutputTokens: 2048,
    },
    seoOutputSchema,
  );

  return {
    excerptAr: fitText(raw.excerptAr, BLOG_LIMITS.excerpt),
    excerptEn: fitText(raw.excerptEn, BLOG_LIMITS.excerpt),
    seoTitleAr: fitText(raw.seoTitleAr, BLOG_LIMITS.seoTitle),
    seoTitleEn: fitText(raw.seoTitleEn, BLOG_LIMITS.seoTitle),
    seoDescriptionAr: fitText(raw.seoDescriptionAr, BLOG_LIMITS.seoDescription),
    seoDescriptionEn: fitText(raw.seoDescriptionEn, BLOG_LIMITS.seoDescription),
    keywordsAr: toKeywords(raw.keywordsAr),
    keywordsEn: toKeywords(raw.keywordsEn),
  };
}

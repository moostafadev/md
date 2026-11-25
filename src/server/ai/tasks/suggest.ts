import { AI_LIMITS } from "@/shared/ai/constants";
import type { ArticleContextInput } from "@/shared/ai/schema";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import { AiError } from "../errors";
import { buildSuggestPrompt, buildSystem } from "../prompts";
import { requestJson } from "../request";
import { suggestOutputSchema } from "../schemas";
import { loadTerms, pickCategory, pickTags } from "../terms";
import { fitText, toPlainText } from "../text";
import type { MetaSuggestion } from "../types";

export async function suggestMeta(
  input: ArticleContextInput,
): Promise<MetaSuggestion> {
  const { categories, tags } = await loadTerms();

  const raw = await requestJson(
    {
      system: buildSystem(),
      prompt: buildSuggestPrompt(
        {
          titleAr: input.titleAr,
          titleEn: input.titleEn,
          textAr: toPlainText(input.contentAr),
          textEn: toPlainText(input.contentEn),
        },
        categories,
        tags,
      ),
      temperature: 0.7,
      maxOutputTokens: 2048,
    },
    suggestOutputSchema,
  );

  const titles = raw.titles
    .map((item) => ({
      ar: fitText(item.ar, BLOG_LIMITS.title),
      en: fitText(item.en, BLOG_LIMITS.title),
    }))
    .filter((item) => item.ar && item.en)
    .slice(0, AI_LIMITS.suggestions.titles);

  if (titles.length === 0) throw new AiError("invalid");

  return {
    titles,
    categoryId: pickCategory(raw.categoryId, categories),
    tagIds: pickTags(raw.tagIds, tags),
  };
}

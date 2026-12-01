import { randomUUID } from "node:crypto";

import { getAuthorStyle } from "@/server/blog/ai-settings";
import { countWords } from "@/shared/ai/count-words";
import type { GenerateInput } from "@/shared/ai/schema";
import type { Locale } from "@/shared/i18n/config";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import { getBlockText } from "@/shared/blog/reading-time";
import { slugify } from "@/shared/blog/slug";

import { AiError } from "../errors";
import { buildGeneratePrompt, buildSystem } from "../prompts";
import { requestJson } from "../request";
import { sanitizeBlocks } from "../sanitize";
import { articleLocaleOutputSchema } from "../schemas";
import { loadTerms, pickCategory, pickTags } from "../terms";
import { fitText, toKeywords } from "../text";
import type { TermOption } from "../terms";
import type { GeneratedArticle } from "../types";
import { searchArticleSources } from "../providers/tavily";
import type { ArticleResearchSource } from "../providers/tavily";

const RESEARCH_COUNTS: Record<GenerateInput["length"], number> = {
  short: 4,
  medium: 6,
  long: 8,
};

const OUTPUT_TOKEN_LIMITS: Record<GenerateInput["length"], number> = {
  short: 8_000,
  medium: 12_000,
  long: 18_000,
};

const REQUEST_TIMEOUT_MS = 180_000;

type LocaleArticle = {
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string | string[];
  categoryId: string;
  tagIds: string[];
  content: Record<string, unknown>[];
};

type GenerateLocaleOptions = {
  input: GenerateInput;
  locale: Locale;
  style: string;
  variationSeed: string;
  categories: TermOption[];
  tags: TermOption[];
  model: "article" | "longArticle";
  research: ArticleResearchSource[];
};

function reject(reason: string, details: Record<string, unknown> = {}): never {
  console.warn("Article generation rejected", { reason, ...details });

  throw new AiError("invalid");
}

function validateArticleStructure(
  content: ReturnType<typeof sanitizeBlocks>,
  locale: Locale,
) {
  const faqCount = content.filter((block) => block.type === "faq").length;
  const ctaCount = content.filter((block) => block.type === "cta").length;
  const lastType = content.at(-1)?.type;

  if (faqCount !== 1 || ctaCount !== 1 || lastType !== "cta") {
    reject("structure", { locale, faqCount, ctaCount, lastType });
  }
}

async function generateLocaleArticle({
  input,
  locale,
  style,
  variationSeed,
  categories,
  tags,
  model,
  research,
}: GenerateLocaleOptions): Promise<LocaleArticle> {
  const result = await requestJson(
    {
      system: buildSystem(style, locale),
      prompt: buildGeneratePrompt(
        input,
        locale,
        categories,
        tags,
        variationSeed,
        research,
      ),
      temperature: 0.8,
      timeoutMs: REQUEST_TIMEOUT_MS,
      maxOutputTokens: OUTPUT_TOKEN_LIMITS[input.length],
      model,
    },
    articleLocaleOutputSchema,
    { retryTruncated: true },
  );

  if (result.content.length === 0) {
    reject("empty-content", { locale });
  }

  return result;
}

function countArticleWords(content: ReturnType<typeof sanitizeBlocks>) {
  return content.reduce(
    (total, block) => total + countWords(getBlockText(block)),
    0,
  );
}

function addResearchSources(
  content: ReturnType<typeof sanitizeBlocks>,
  sources: ArticleResearchSource[],
  locale: Locale,
) {
  const isArabic = locale === "ar";
  const items = sources.flatMap((source) => {
    const title = source.title.replace(/[\[\]\r\n]/gu, "").slice(0, 120);
    const url = source.url.replace(/\(/gu, "%28").replace(/\)/gu, "%29");
    const item = `[${title}](${url})`;

    return item.length <= 1_000 ? [item] : [];
  });

  if (items.length === 0) return content;

  const faqIndex = content.findIndex((block) => block.type === "faq");
  const insertionIndex = faqIndex < 0 ? content.length : faqIndex;

  content.splice(
    insertionIndex,
    0,
    {
      id: randomUUID(),
      type: "heading",
      level: 2,
      text: isArabic ? "المصادر" : "Sources",
    },
    {
      id: randomUUID(),
      type: "list",
      ordered: false,
      items,
    },
  );

  return content;
}

export async function generateArticle(
  input: GenerateInput,
): Promise<GeneratedArticle> {
  const [{ categories, tags }, authorStyle, sourcesAr, sourcesEn] =
    await Promise.all([
      loadTerms(),
      getAuthorStyle(),
      searchArticleSources(
        input.topic,
        "ar",
        RESEARCH_COUNTS[input.length],
      ),
      searchArticleSources(
        input.topic,
        "en",
        RESEARCH_COUNTS[input.length],
      ),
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
  const model = input.length === "long" ? "longArticle" : "article";

  const [rawArabic, rawEnglish] = await Promise.all([
    generateLocaleArticle({
      input,
      locale: "ar",
      style,
      variationSeed: `${variationSeed}-ar`,
      categories,
      tags,
      model,
      research: sourcesAr,
    }),
    generateLocaleArticle({
      input,
      locale: "en",
      style,
      variationSeed: `${variationSeed}-en`,
      categories: [],
      tags: [],
      model,
      research: sourcesEn,
    }),
  ]);

  const contentAr = addResearchSources(
    sanitizeBlocks(rawArabic.content),
    sourcesAr,
    "ar",
  );
  const contentEn = addResearchSources(
    sanitizeBlocks(rawEnglish.content),
    sourcesEn,
    "en",
  );

  console.info("Article generation result", {
    length: input.length,
    sourceCountAr: sourcesAr.length,
    sourceCountEn: sourcesEn.length,
    blocksAr: contentAr.length,
    blocksEn: contentEn.length,
    wordsAr: countArticleWords(contentAr),
    wordsEn: countArticleWords(contentEn),
  });

  const titleAr = fitText(rawArabic.title, BLOG_LIMITS.title);
  const titleEn = fitText(rawEnglish.title, BLOG_LIMITS.title);

  if (
    !titleAr ||
    !titleEn ||
    contentAr.length === 0 ||
    contentEn.length === 0
  ) {
    reject("empty-fields", {
      titleAr: Boolean(titleAr),
      titleEn: Boolean(titleEn),
      blocksAr: contentAr.length,
      blocksEn: contentEn.length,
    });
  }

  validateArticleStructure(contentAr, "ar");
  validateArticleStructure(contentEn, "en");

  return {
    titleAr,
    titleEn,
    slugAr: slugify(titleAr),
    slugEn: slugify(titleEn),
    excerptAr: fitText(rawArabic.excerpt, BLOG_LIMITS.excerpt),
    excerptEn: fitText(rawEnglish.excerpt, BLOG_LIMITS.excerpt),
    seoTitleAr: fitText(rawArabic.seoTitle, BLOG_LIMITS.seoTitle),
    seoTitleEn: fitText(rawEnglish.seoTitle, BLOG_LIMITS.seoTitle),
    seoDescriptionAr: fitText(
      rawArabic.seoDescription,
      BLOG_LIMITS.seoDescription,
    ),
    seoDescriptionEn: fitText(
      rawEnglish.seoDescription,
      BLOG_LIMITS.seoDescription,
    ),
    keywordsAr: toKeywords(rawArabic.keywords),
    keywordsEn: toKeywords(rawEnglish.keywords),
    categoryId: pickCategory(rawArabic.categoryId, categories),
    tagIds: pickTags(rawArabic.tagIds, tags),
    contentAr,
    contentEn,
  };
}

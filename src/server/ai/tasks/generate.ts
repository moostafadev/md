import { randomUUID } from "node:crypto";

import { getAuthorStyle } from "@/server/blog/ai-settings";
import { countWords } from "@/shared/ai/count-words";
import type { GenerateInput } from "@/shared/ai/schema";
import type { Locale } from "@/shared/i18n/config";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import { getBlockText } from "@/shared/blog/reading-time";
import { slugify } from "@/shared/blog/slug";

import { mapWithLimit } from "../concurrency";
import { AiError } from "../errors";
import {
  buildArticlePlanPrompt,
  buildArticleSectionsPrompt,
  buildSystem,
} from "../prompts";
import { requestJson } from "../request";
import { sanitizeBlocks } from "../sanitize";
import {
  articlePlanOutputSchema,
  articleSectionsOutputSchema,
} from "../schemas";
import { loadTerms, pickCategory, pickTags } from "../terms";
import { fitText, toKeywords } from "../text";
import type { TermOption } from "../terms";
import type { GeneratedArticle } from "../types";

const SECTION_COUNTS: Record<GenerateInput["length"], number> = {
  short: 4,
  medium: 5,
  long: 8,
};

const SECTION_BATCH_SIZE = 2;
const SECTION_CONCURRENCY = 2;
const PLAN_MAX_OUTPUT_TOKENS = 3000;
const SECTION_MAX_OUTPUT_TOKENS = 7000;
const COMPACT_SECTION_MAX_OUTPUT_TOKENS = 4500;
const REQUEST_TIMEOUT_MS = 180_000;

type ArticleSection = {
  title: string;
  goal: string;
};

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
};

function getModel(length: GenerateInput["length"]) {
  return length === "long" ? "longArticle" : "article";
}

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

function splitIntoBatches<T>(items: T[], batchSize: number) {
  const batches: T[][] = [];

  for (let index = 0; index < items.length; index += batchSize) {
    batches.push(items.slice(index, index + batchSize));
  }

  return batches;
}

async function generateSectionBatch(options: {
  input: GenerateInput;
  locale: Locale;
  style: string;
  articleTitle: string;
  allSections: ArticleSection[];
  currentSections: ArticleSection[];
  sectionStartIndex: number;
  targetWordsPerSection: number;
  variationSeed: string;
  model: "article" | "longArticle";
  compact?: boolean;
}): Promise<Record<string, unknown>[]> {
  const {
    input,
    locale,
    style,
    articleTitle,
    allSections,
    currentSections,
    sectionStartIndex,
    targetWordsPerSection,
    variationSeed,
    model,
    compact = false,
  } = options;

  const prompt = buildArticleSectionsPrompt({
    topic: input.topic,
    notes: input.notes,
    locale,
    articleTitle,
    allSections,
    currentSections,
    sectionStartIndex,
    targetWordsPerSection,
    compact,
  });

  try {
    const result = await requestJson(
      {
        system: buildSystem(style, locale),
        prompt: `${prompt}\n\nGeneration reference: ${variationSeed}`,
        temperature: compact ? 0.7 : 0.85,
        timeoutMs: REQUEST_TIMEOUT_MS,
        maxOutputTokens: compact
          ? COMPACT_SECTION_MAX_OUTPUT_TOKENS
          : SECTION_MAX_OUTPUT_TOKENS,
        model,
      },
      articleSectionsOutputSchema,
    );

    if (result.content.length === 0) {
      reject("empty-section-batch", { locale, sectionStartIndex });
    }

    return result.content;
  } catch (error) {
    if (!(error instanceof AiError) || error.code !== "truncated") {
      throw error;
    }

    if (currentSections.length > 1) {
      const midpoint = Math.ceil(currentSections.length / 2);
      const firstSections = currentSections.slice(0, midpoint);
      const secondSections = currentSections.slice(midpoint);

      const [firstContent, secondContent] = await Promise.all([
        generateSectionBatch({
          ...options,
          currentSections: firstSections,
        }),
        generateSectionBatch({
          ...options,
          currentSections: secondSections,
          sectionStartIndex: sectionStartIndex + midpoint,
        }),
      ]);

      return [...firstContent, ...secondContent];
    }

    if (!compact) {
      return generateSectionBatch({
        ...options,
        compact: true,
      });
    }

    throw error;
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
}: GenerateLocaleOptions): Promise<LocaleArticle> {
  const plan = await requestJson(
    {
      system: buildSystem(style, locale),
      prompt: buildArticlePlanPrompt(
        input,
        locale,
        categories,
        tags,
        variationSeed,
      ),
      temperature: 0.8,
      timeoutMs: REQUEST_TIMEOUT_MS,
      maxOutputTokens: PLAN_MAX_OUTPUT_TOKENS,
      model,
    },
    articlePlanOutputSchema,
    { retryTruncated: true },
  );

  const expectedSectionCount = SECTION_COUNTS[input.length];

  if (plan.sections.length !== expectedSectionCount) {
    reject("section-count", {
      locale,
      expected: expectedSectionCount,
      received: plan.sections.length,
    });
  }

  const targetWordsPerSection = Math.ceil(
    {
      short: 1000,
      medium: 1500,
      long: 2500,
    }[input.length] / plan.sections.length,
  );

  const batches = splitIntoBatches(plan.sections, SECTION_BATCH_SIZE);

  const batchResults = await mapWithLimit(
    batches,
    SECTION_CONCURRENCY,
    (batch, index) =>
      generateSectionBatch({
        input,
        locale,
        style,
        articleTitle: plan.title,
        allSections: plan.sections,
        currentSections: batch,
        sectionStartIndex: index * SECTION_BATCH_SIZE,
        targetWordsPerSection,
        variationSeed,
        model,
      }),
  );

  const content = batchResults.flat();

  if (content.length === 0) {
    reject("empty-content", { locale });
  }

  return {
    title: plan.title,
    excerpt: plan.excerpt,
    seoTitle: plan.seoTitle,
    seoDescription: plan.seoDescription,
    keywords: plan.keywords,
    categoryId: plan.categoryId,
    tagIds: plan.tagIds,
    content,
  };
}

function countArticleWords(content: ReturnType<typeof sanitizeBlocks>) {
  return content.reduce(
    (total, block) => total + countWords(getBlockText(block)),
    0,
  );
}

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
  const model = getModel(input.length);

  const [rawArabic, rawEnglish] = await Promise.all([
    generateLocaleArticle({
      input,
      locale: "ar",
      style,
      variationSeed: `${variationSeed}-ar`,
      categories,
      tags,
      model,
    }),
    generateLocaleArticle({
      input,
      locale: "en",
      style,
      variationSeed: `${variationSeed}-en`,
      categories: [],
      tags: [],
      model,
    }),
  ]);

  const contentAr = sanitizeBlocks(rawArabic.content);
  const contentEn = sanitizeBlocks(rawEnglish.content);

  console.info("Article generation result", {
    length: input.length,
    rawBlocksAr: rawArabic.content.length,
    rawBlocksEn: rawEnglish.content.length,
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

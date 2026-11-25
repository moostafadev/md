export const AI_TABS = [
  "generate",
  "translate",
  "seo",
  "suggest",
  "images",
] as const;

export type AiTab = (typeof AI_TABS)[number];

export const ARTICLE_FIELDS = [
  "titleAr",
  "titleEn",
  "slugAr",
  "slugEn",
  "excerptAr",
  "excerptEn",
  "seoTitleAr",
  "seoTitleEn",
  "seoDescriptionAr",
  "seoDescriptionEn",
  "keywordsAr",
  "keywordsEn",
] as const;

export const SEO_FIELDS = [
  "excerptAr",
  "excerptEn",
  "seoTitleAr",
  "seoTitleEn",
  "seoDescriptionAr",
  "seoDescriptionEn",
  "keywordsAr",
  "keywordsEn",
] as const;

export const LOCALE_FIELDS = {
  ar: { title: "titleAr", excerpt: "excerptAr", slug: "slugAr" },
  en: { title: "titleEn", excerpt: "excerptEn", slug: "slugEn" },
} as const;

export const SET_VALUE_OPTIONS = {
  shouldDirty: true,
  shouldValidate: true,
} as const;

export const REWRITE_MIN_LENGTH = 20;

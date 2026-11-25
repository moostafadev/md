import type { Block } from "@/shared/blog/blocks";

export type GeneratedArticle = {
  titleAr: string;
  titleEn: string;
  slugAr: string;
  slugEn: string;
  excerptAr: string;
  excerptEn: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  keywordsAr: string;
  keywordsEn: string;
  categoryId: string;
  tagIds: string[];
  contentAr: Block[];
  contentEn: Block[];
};

export type TranslatedArticle = {
  title: string;
  excerpt: string;
  content: Block[];
};

export type SeoSuggestion = {
  excerptAr: string;
  excerptEn: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  keywordsAr: string;
  keywordsEn: string;
};

export type RewriteResult = {
  text: string;
};

export type MetaSuggestion = {
  titles: { ar: string; en: string }[];
  categoryId: string;
  tagIds: string[];
};

export type ImageSuggestion = {
  afterIndex: number;
  alt: string;
  caption: string;
};

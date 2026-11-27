import { z } from "zod";

const rawBlocks = z.array(z.record(z.string(), z.unknown()));

const keywords = z.union([z.string(), z.array(z.string())]);

const articleSectionPlanSchema = z.object({
  title: z.string().trim().min(2).max(160),
  goal: z.string().trim().min(5).max(500),
});

export const articlePlanOutputSchema = z.object({
  title: z.string().trim().min(2).max(200),
  excerpt: z.string().trim().min(1).max(500),
  seoTitle: z.string().catch(""),
  seoDescription: z.string().catch(""),
  keywords: keywords.catch(""),
  categoryId: z.string().catch(""),
  tagIds: z.array(z.string()).catch([]),
  sections: z.array(articleSectionPlanSchema).min(3).max(10),
});

export const articleSectionsOutputSchema = z.object({
  content: rawBlocks,
});

export const articleLocaleOutputSchema = z.object({
  title: z.string(),
  excerpt: z.string(),
  seoTitle: z.string().catch(""),
  seoDescription: z.string().catch(""),
  keywords: keywords.catch(""),
  categoryId: z.string().catch(""),
  tagIds: z.array(z.string()).catch([]),
  content: rawBlocks,
});

export const articleOutputSchema = z.object({
  titleAr: z.string(),
  titleEn: z.string(),
  excerptAr: z.string(),
  excerptEn: z.string(),
  seoTitleAr: z.string().catch(""),
  seoTitleEn: z.string().catch(""),
  seoDescriptionAr: z.string().catch(""),
  seoDescriptionEn: z.string().catch(""),
  keywordsAr: keywords.catch(""),
  keywordsEn: keywords.catch(""),
  categoryId: z.string().catch(""),
  tagIds: z.array(z.string()).catch([]),
  contentAr: rawBlocks,
  contentEn: rawBlocks,
});

export const seoOutputSchema = z.object({
  excerptAr: z.string().catch(""),
  excerptEn: z.string().catch(""),
  seoTitleAr: z.string().catch(""),
  seoTitleEn: z.string().catch(""),
  seoDescriptionAr: z.string().catch(""),
  seoDescriptionEn: z.string().catch(""),
  keywordsAr: keywords.catch(""),
  keywordsEn: keywords.catch(""),
});

export const rewriteOutputSchema = z.object({
  text: z.string().min(1),
});

export const suggestOutputSchema = z.object({
  titles: z.array(z.object({ ar: z.string(), en: z.string() })),
  categoryId: z.string().catch(""),
  tagIds: z.array(z.string()).catch([]),
});

export const imagesOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      afterIndex: z.number(),
      alt: z.string(),
      caption: z.string().catch(""),
    }),
  ),
});

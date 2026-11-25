import { z } from "zod";

const rawBlocks = z.array(z.record(z.string(), z.unknown()));

const keywords = z.union([z.string(), z.array(z.string())]);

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

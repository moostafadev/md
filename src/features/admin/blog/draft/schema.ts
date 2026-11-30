import { z } from "zod";

import { blocksSchema } from "@/shared/blog/blocks";
import { POST_STATUSES } from "@/shared/blog/constants";
import { DEFAULT_POSTER_THEME_COLOR } from "@/shared/blog/poster";

export const draftValuesSchema = z.object({
  titleAr: z.string(),
  titleEn: z.string(),
  slugAr: z.string(),
  slugEn: z.string(),
  excerptAr: z.string(),
  excerptEn: z.string(),
  categoryId: z.string(),
  tagIds: z.array(z.string()),
  status: z.enum(POST_STATUSES),
  publishedAt: z.string(),
  featured: z.boolean(),
  seoTitleAr: z.string(),
  seoTitleEn: z.string(),
  seoDescriptionAr: z.string(),
  seoDescriptionEn: z.string(),
  keywordsAr: z.string(),
  keywordsEn: z.string(),
  posterTitleAr: z.string().catch(""),
  posterTitleEn: z.string().catch(""),
  posterTextAr: z.string().catch(""),
  posterTextEn: z.string().catch(""),
  posterTemplate: z
    .enum(["MINIMAL", "GRADIENT", "EDITORIAL", "DARK"])
    .catch("MINIMAL"),
  posterThemeColor: z
    .string()
    .regex(/^#[\da-fA-F]{6}$/)
    .catch(DEFAULT_POSTER_THEME_COLOR),
});

export const draftSchema = z.object({
  savedAt: z.number(),
  values: draftValuesSchema,
  contentAr: blocksSchema,
  contentEn: blocksSchema,
});

export type DraftValues = z.infer<typeof draftValuesSchema>;

export type PostDraft = z.infer<typeof draftSchema>;

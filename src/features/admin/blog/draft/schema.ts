import { z } from "zod";

import { blocksSchema } from "@/shared/blog/blocks";
import { POST_STATUSES } from "@/shared/blog/constants";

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
});

export const draftSchema = z.object({
  savedAt: z.number(),
  values: draftValuesSchema,
  contentAr: blocksSchema,
  contentEn: blocksSchema,
});

export type DraftValues = z.infer<typeof draftValuesSchema>;

export type PostDraft = z.infer<typeof draftSchema>;

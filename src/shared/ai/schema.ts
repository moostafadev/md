import { z } from "zod";

import { blocksSchema } from "@/shared/blog/blocks";
import { locales } from "@/shared/i18n/config";

import { AI_LIMITS, ARTICLE_LENGTHS, REWRITE_MODES } from "./constants";

const locale = z.enum(locales);

const title = z.string().trim().max(AI_LIMITS.title.max);

export const generateInputSchema = z.object({
  topic: z.string().trim().min(AI_LIMITS.topic.min).max(AI_LIMITS.topic.max),
  notes: z.string().trim().max(AI_LIMITS.notes.max),
  length: z.enum(ARTICLE_LENGTHS),
});

export const translateInputSchema = z.object({
  from: locale,
  title,
  excerpt: z.string().trim().max(AI_LIMITS.excerpt.max),
  content: blocksSchema.min(1),
});

export const articleContextSchema = z
  .object({
    titleAr: title,
    titleEn: title,
    contentAr: blocksSchema,
    contentEn: blocksSchema,
  })
  .refine((value) => value.contentAr.length + value.contentEn.length > 0);

export const rewriteInputSchema = z.object({
  text: z.string().trim().min(AI_LIMITS.text.min).max(AI_LIMITS.text.max),
  mode: z.enum(REWRITE_MODES),
  locale,
});

export const imagesInputSchema = z.object({
  locale,
  content: blocksSchema.min(1),
});

export type GenerateInput = z.infer<typeof generateInputSchema>;

export type TranslateInput = z.infer<typeof translateInputSchema>;

export type ArticleContextInput = z.infer<typeof articleContextSchema>;

export type RewriteInput = z.infer<typeof rewriteInputSchema>;

export type ImagesInput = z.infer<typeof imagesInputSchema>;

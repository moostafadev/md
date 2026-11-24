import { z } from "zod";

import { SERVICE_LIMITS } from "./constants";
import { normalizeKeywords } from "./keywords";

type Limits = { min: number; max: number };

const title = z
  .string()
  .trim()
  .min(SERVICE_LIMITS.title.min)
  .max(SERVICE_LIMITS.title.max);

const description = z
  .string()
  .trim()
  .min(SERVICE_LIMITS.description.min)
  .max(SERVICE_LIMITS.description.max);

function optionalText({ min, max }: Limits) {
  return z
    .string()
    .trim()
    .max(max)
    .refine((value) => value.length === 0 || value.length >= min)
    .transform((value) => value || null);
}

const keywords = z
  .string()
  .trim()
  .max(SERVICE_LIMITS.keywords.max)
  .transform(normalizeKeywords);

export const serviceSchema = z.object({
  titleAr: title,
  titleEn: title,
  descriptionAr: description,
  descriptionEn: description,
  seoTitleAr: optionalText(SERVICE_LIMITS.seoTitle),
  seoTitleEn: optionalText(SERVICE_LIMITS.seoTitle),
  seoDescriptionAr: optionalText(SERVICE_LIMITS.seoDescription),
  seoDescriptionEn: optionalText(SERVICE_LIMITS.seoDescription),
  keywordsAr: keywords,
  keywordsEn: keywords,
  active: z.boolean(),
});

export type ServiceInput = z.infer<typeof serviceSchema>;

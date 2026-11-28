import { z } from "zod";

import { normalizeTags } from "@/shared/projects/tags";
import { isHttpUrl } from "@/shared/projects/url";

import { PRODUCT_LIMITS } from "./constants";

type Limits = { min: number; max: number };

const title = z
  .string()
  .trim()
  .min(PRODUCT_LIMITS.title.min)
  .max(PRODUCT_LIMITS.title.max);

const description = z
  .string()
  .trim()
  .min(PRODUCT_LIMITS.description.min)
  .max(PRODUCT_LIMITS.description.max);

function optionalText({ min, max }: Limits) {
  return z
    .string()
    .trim()
    .max(max)
    .refine((value) => value.length === 0 || value.length >= min)
    .transform((value) => value || null);
}

const optionalUrl = z
  .string()
  .trim()
  .max(PRODUCT_LIMITS.url.max)
  .refine((value) => value.length === 0 || isHttpUrl(value))
  .transform((value) => value || null);

const keywords = z
  .string()
  .trim()
  .max(PRODUCT_LIMITS.keywords.max)
  .transform(
    (value) => normalizeTags(value, PRODUCT_LIMITS.keywords).join(", ") || null,
  );

export const productSchema = z.object({
  titleAr: title,
  titleEn: title,
  descriptionAr: description,
  descriptionEn: description,
  previewUrl: optionalUrl,
  seoTitleAr: optionalText(PRODUCT_LIMITS.seoTitle),
  seoTitleEn: optionalText(PRODUCT_LIMITS.seoTitle),
  seoDescriptionAr: optionalText(PRODUCT_LIMITS.seoDescription),
  seoDescriptionEn: optionalText(PRODUCT_LIMITS.seoDescription),
  keywordsAr: keywords,
  keywordsEn: keywords,
  active: z.boolean(),
  comingSoon: z.boolean(),
});

export type ProductInput = z.infer<typeof productSchema>;

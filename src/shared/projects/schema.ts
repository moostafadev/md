import { z } from "zod";

import { PROJECT_LIMITS } from "./constants";
import { normalizeTags } from "./tags";
import { isHttpUrl } from "./url";

type Limits = { min: number; max: number };

const title = z
  .string()
  .trim()
  .min(PROJECT_LIMITS.title.min)
  .max(PROJECT_LIMITS.title.max);

const description = z
  .string()
  .trim()
  .min(PROJECT_LIMITS.description.min)
  .max(PROJECT_LIMITS.description.max);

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
  .max(PROJECT_LIMITS.url.max)
  .refine((value) => value.length === 0 || isHttpUrl(value))
  .transform((value) => value || null);

const keywords = z
  .string()
  .trim()
  .max(PROJECT_LIMITS.keywords.max)
  .transform(
    (value) => normalizeTags(value, PROJECT_LIMITS.keywords).join(", ") || null,
  );

const techs = z
  .string()
  .trim()
  .max(PROJECT_LIMITS.techs.max)
  .transform((value) => normalizeTags(value, PROJECT_LIMITS.techs))
  .refine((value) => value.length > 0);

export const projectSchema = z.object({
  titleAr: title,
  titleEn: title,
  descriptionAr: description,
  descriptionEn: description,
  techs,
  githubUrl: optionalUrl,
  previewUrl: optionalUrl,
  seoTitleAr: optionalText(PROJECT_LIMITS.seoTitle),
  seoTitleEn: optionalText(PROJECT_LIMITS.seoTitle),
  seoDescriptionAr: optionalText(PROJECT_LIMITS.seoDescription),
  seoDescriptionEn: optionalText(PROJECT_LIMITS.seoDescription),
  keywordsAr: keywords,
  keywordsEn: keywords,
  active: z.boolean(),
});

export type ProjectInput = z.infer<typeof projectSchema>;

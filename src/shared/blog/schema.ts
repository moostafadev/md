import { z } from "zod";

import { normalizeTags } from "@/shared/projects/tags";

import { blocksSchema } from "./blocks";
import { cleanBlocks } from "./clean";
import { BLOG_LIMITS, POST_STATUSES } from "./constants";
import { DEFAULT_POSTER_THEME_COLOR } from "./poster/types";
import { slugify } from "./slug";

type Limits = { min: number; max: number };

const objectId = z.string().regex(/^[a-f\d]{24}$/i);

function text({ min, max }: Limits) {
  return z.string().trim().min(min).max(max);
}

function optionalText({ min, max }: Limits) {
  return z
    .string()
    .trim()
    .max(max)
    .refine((value) => value.length === 0 || value.length >= min)
    .transform((value) => value || null);
}

function posterTitle() {
  return z
    .string()
    .trim()
    .max(100)
    .transform((value) => value || null);
}

function posterText() {
  return z
    .string()
    .trim()
    .max(240)
    .transform((value) => value || null);
}

function slug({ min, max }: Limits) {
  return z
    .string()
    .trim()
    .transform(slugify)
    .pipe(z.string().min(min).max(max));
}

const keywords = z
  .string()
  .trim()
  .max(BLOG_LIMITS.keywords.max)
  .transform(
    (value) => normalizeTags(value, BLOG_LIMITS.keywords).join(", ") || null,
  );

const content = blocksSchema.transform(cleanBlocks);

export const postSchema = z
  .object({
    titleAr: text(BLOG_LIMITS.title),
    titleEn: text(BLOG_LIMITS.title),
    slugAr: slug(BLOG_LIMITS.slug),
    slugEn: slug(BLOG_LIMITS.slug),
    excerptAr: text(BLOG_LIMITS.excerpt),
    excerptEn: text(BLOG_LIMITS.excerpt),
    contentAr: content,
    contentEn: content,
    categoryId: z
      .union([z.literal(""), objectId])
      .transform((value) => value || null),
    tagIds: z
      .array(objectId)
      .max(BLOG_LIMITS.tags.count)
      .transform((ids) => [...new Set(ids)]),
    status: z.enum(POST_STATUSES),
    publishedAt: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || !Number.isNaN(new Date(value).getTime()),
      )
      .transform((value) => (value ? new Date(value) : null)),
    featured: z.boolean(),
    posterTitleAr: posterTitle(),
    posterTitleEn: posterTitle(),
    posterTextAr: posterText(),
    posterTextEn: posterText(),
    posterTemplate: z
      .enum(["MINIMAL", "GRADIENT", "EDITORIAL", "DARK"])
      .default("MINIMAL"),
    posterThemeColor: z
      .string()
      .regex(/^#[\da-fA-F]{6}$/)
      .default(DEFAULT_POSTER_THEME_COLOR),
    seoTitleAr: optionalText(BLOG_LIMITS.seoTitle),
    seoTitleEn: optionalText(BLOG_LIMITS.seoTitle),
    seoDescriptionAr: optionalText(BLOG_LIMITS.seoDescription),
    seoDescriptionEn: optionalText(BLOG_LIMITS.seoDescription),
    keywordsAr: keywords,
    keywordsEn: keywords,
  })
  .superRefine((data, ctx) => {
    if (data.status !== "DRAFT") {
      for (const key of ["contentAr", "contentEn"] as const) {
        if (data[key].length === 0) {
          ctx.addIssue({ code: "custom", message: "required", path: [key] });
        }
      }
    }

    if (
      data.status === "SCHEDULED" &&
      (!data.publishedAt || data.publishedAt.getTime() <= Date.now())
    ) {
      ctx.addIssue({
        code: "custom",
        message: "invalid schedule",
        path: ["publishedAt"],
      });
    }
  });

export const termSchema = z.object({
  titleAr: text(BLOG_LIMITS.term.title),
  titleEn: text(BLOG_LIMITS.term.title),
  slug: slug(BLOG_LIMITS.term.slug),
  active: z.boolean(),
});

export type PostInput = z.infer<typeof postSchema>;

export type TermInput = z.infer<typeof termSchema>;

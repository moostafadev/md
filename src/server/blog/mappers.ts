import type { BlogTerm, Post, Prisma } from "@prisma/client";

import { blocksSchema } from "@/shared/blog/blocks";
import type { Block } from "@/shared/blog/blocks";
import type { Locale } from "@/shared/i18n/config";
import {
  DEFAULT_POSTER_THEME_COLOR,
  POSTER_TEMPLATES,
  formatPosterDate,
  isPosterThemeColor,
  type PosterTemplateKey,
} from "@/shared/blog/poster";

import type { CardRecord, SummaryRecord } from "./selects";
import type {
  AdminPost,
  AdminPostSummary,
  AdminTerm,
  PostCover,
  PublicPost,
  PublicPostCard,
  PublicTerm,
  TermSource,
} from "./types";

type CoverFields = {
  coverUrl: string | null;
  coverWidth: number | null;
  coverHeight: number | null;
};

export function toBlocks(value: Prisma.JsonValue): Block[] {
  const parsed = blocksSchema.safeParse(value);

  return parsed.success ? parsed.data : [];
}

function toCover(record: CoverFields): PostCover | null {
  if (!record.coverUrl) return null;

  return {
    url: record.coverUrl,
    width: record.coverWidth ?? 1600,
    height: record.coverHeight ?? 900,
  };
}

function toPosterTemplate(value: string): PosterTemplateKey {
  return (POSTER_TEMPLATES as readonly string[]).includes(value)
    ? (value as PosterTemplateKey)
    : "MINIMAL";
}

function toPosterThemeColor(value: string | null): string {
  return isPosterThemeColor(value) ? value : DEFAULT_POSTER_THEME_COLOR;
}

export function toAdminTerm(record: BlogTerm): AdminTerm {
  return {
    id: record.id,
    kind: record.kind,
    titleAr: record.titleAr,
    titleEn: record.titleEn,
    slug: record.slug,
    active: record.active,
  };
}

export function toPublicTerm(record: TermSource, locale: Locale): PublicTerm {
  return {
    id: record.id,
    title: locale === "ar" ? record.titleAr : record.titleEn,
    slug: record.slug,
  };
}

export function toAdminPost(record: Post): AdminPost {
  return {
    id: record.id,
    titleAr: record.titleAr,
    titleEn: record.titleEn,
    slugAr: record.slugAr,
    slugEn: record.slugEn,
    excerptAr: record.excerptAr,
    excerptEn: record.excerptEn,
    contentAr: toBlocks(record.contentAr),
    contentEn: toBlocks(record.contentEn),
    cover: toCover(record),
    posterTitleAr: record.posterTitleAr,
    posterTitleEn: record.posterTitleEn,
    posterTextAr: record.posterTextAr,
    posterTextEn: record.posterTextEn,
    posterTemplate: toPosterTemplate(record.posterTemplate),
    posterThemeColor: toPosterThemeColor(record.posterThemeColor),
    categoryId: record.categoryId,
    tagIds: record.tagIds,
    status: record.status,
    featured: record.featured,
    publishedAt: record.publishedAt?.toISOString() ?? null,
    seoTitleAr: record.seoTitleAr,
    seoTitleEn: record.seoTitleEn,
    seoDescriptionAr: record.seoDescriptionAr,
    seoDescriptionEn: record.seoDescriptionEn,
    keywordsAr: record.keywordsAr,
    keywordsEn: record.keywordsEn,
  };
}

export function toAdminSummary(
  record: SummaryRecord,
  categories: Map<string, string>,
): AdminPostSummary {
  return {
    id: record.id,
    titleAr: record.titleAr,
    titleEn: record.titleEn,
    status: record.status,
    featured: record.featured,
    publishedAt: record.publishedAt?.toISOString() ?? null,
    coverUrl: record.coverUrl,
    categoryTitle: record.categoryId
      ? (categories.get(record.categoryId) ?? null)
      : null,
    poster: {
      title: record.posterTitleAr?.trim() || record.titleAr,
      text: record.posterTextAr?.trim() || record.excerptAr,
      date: (record.publishedAt ?? record.createdAt).toISOString(),
      template: toPosterTemplate(record.posterTemplate),
      themeColor: toPosterThemeColor(record.posterThemeColor),
    },
  };
}

export function toPublicCard(
  record: CardRecord,
  locale: Locale,
  terms: Map<string, TermSource>,
): PublicPostCard {
  const isArabic = locale === "ar";
  const category = record.categoryId ? terms.get(record.categoryId) : undefined;

  return {
    id: record.id,
    slug: isArabic ? record.slugAr : record.slugEn,
    title: isArabic ? record.titleAr : record.titleEn,
    excerpt: isArabic ? record.excerptAr : record.excerptEn,
    cover: toCover(record),
    posterVersion: record.updatedAt.getTime(),
    poster: {
      title:
        (isArabic ? record.posterTitleAr : record.posterTitleEn)?.trim() ||
        (isArabic ? record.titleAr : record.titleEn),
      text:
        (isArabic ? record.posterTextAr : record.posterTextEn)?.trim() ||
        (isArabic ? record.excerptAr : record.excerptEn),
      category: category ? toPublicTerm(category, locale).title : null,
      date: formatPosterDate(record.publishedAt ?? record.createdAt, locale),
      template: toPosterTemplate(record.posterTemplate),
      themeColor: toPosterThemeColor(record.posterThemeColor),
    },
    category: category ? toPublicTerm(category, locale) : null,
    publishedAt: (record.publishedAt ?? record.createdAt).toISOString(),
    readingMinutes: isArabic ? record.readingAr : record.readingEn,
    featured: record.featured,
  };
}

export function toPublicPost(
  record: Post,
  locale: Locale,
  terms: Map<string, TermSource>,
): PublicPost {
  const isArabic = locale === "ar";

  return {
    ...toPublicCard(record, locale, terms),
    content: toBlocks(isArabic ? record.contentAr : record.contentEn),
    tags: record.tagIds.flatMap((id) => {
      const term = terms.get(id);

      return term ? [toPublicTerm(term, locale)] : [];
    }),
    updatedAt: record.updatedAt.toISOString(),
    posterImageUrl: isArabic
      ? record.posterImageUrlAr
      : record.posterImageUrlEn,
    seoTitle: isArabic ? record.seoTitleAr : record.seoTitleEn,
    seoDescription: isArabic
      ? record.seoDescriptionAr
      : record.seoDescriptionEn,
    keywords: isArabic ? record.keywordsAr : record.keywordsEn,
    slugs: { ar: record.slugAr, en: record.slugEn },
  };
}

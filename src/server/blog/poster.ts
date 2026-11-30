import "server-only";

import type { Prisma } from "@prisma/client";

import { prisma } from "@/server/db/prisma";
import type { Locale } from "@/shared/i18n/config";
import {
  DEFAULT_POSTER_THEME_COLOR,
  POSTER_TEMPLATES,
  isPosterThemeColor,
  type PosterTemplateKey,
} from "@/shared/blog/poster";
import { formatPosterDate } from "@/shared/blog/poster/types";

import { loadCategoryTerms, publishedWhere } from "./shared";

export type PosterRecord = {
  title: string;
  text: string;
  category: string | null;
  date: string;
  template: PosterTemplateKey;
  themeColor: string;
};

function slugWhere(locale: Locale, slug: string): Prisma.PostWhereInput {
  return locale === "ar" ? { slugAr: slug } : { slugEn: slug };
}

export async function getPosterRecord(
  locale: Locale,
  slug: string,
): Promise<PosterRecord | null> {
  const isArabic = locale === "ar";

  const post = await prisma.post.findFirst({
    where: { AND: [publishedWhere(), slugWhere(locale, slug)] },
    select: {
      titleAr: true,
      titleEn: true,
      excerptAr: true,
      excerptEn: true,
      posterTitleAr: true,
      posterTitleEn: true,
      posterTextAr: true,
      posterTextEn: true,
      posterTemplate: true,
      posterThemeColor: true,
      categoryId: true,
      publishedAt: true,
      createdAt: true,
    },
  });

  if (!post) return null;

  const template = (POSTER_TEMPLATES as readonly string[]).includes(
    post.posterTemplate,
  )
    ? (post.posterTemplate as PosterTemplateKey)
    : "MINIMAL";

  const terms = await loadCategoryTerms([post]);
  const category = post.categoryId ? terms.get(post.categoryId) : undefined;

  return {
    title:
      (isArabic ? post.posterTitleAr : post.posterTitleEn)?.trim() ||
      (isArabic ? post.titleAr : post.titleEn),
    text:
      (isArabic ? post.posterTextAr : post.posterTextEn)?.trim() ||
      (isArabic ? post.excerptAr : post.excerptEn),
    category: category
      ? isArabic
        ? category.titleAr
        : category.titleEn
      : null,
    date: formatPosterDate(post.publishedAt ?? post.createdAt, locale),
    template,
    themeColor: isPosterThemeColor(post.posterThemeColor)
      ? post.posterThemeColor
      : DEFAULT_POSTER_THEME_COLOR,
  };
}

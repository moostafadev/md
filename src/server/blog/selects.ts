import type { Prisma } from "@prisma/client";

export const CARD_SELECT = {
  id: true,
  slugAr: true,
  slugEn: true,
  titleAr: true,
  titleEn: true,
  excerptAr: true,
  excerptEn: true,
  coverUrl: true,
  coverWidth: true,
  coverHeight: true,
  categoryId: true,
  posterTitleAr: true,
  posterTitleEn: true,
  posterTextAr: true,
  posterTextEn: true,
  posterTemplate: true,
  posterThemeColor: true,
  publishedAt: true,
  readingAr: true,
  readingEn: true,
  featured: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.PostSelect;

export const SUMMARY_SELECT = {
  id: true,
  titleAr: true,
  titleEn: true,
  excerptAr: true,
  status: true,
  featured: true,
  publishedAt: true,
  createdAt: true,
  coverUrl: true,
  categoryId: true,
  posterTitleAr: true,
  posterTextAr: true,
  posterTemplate: true,
  posterThemeColor: true,
} satisfies Prisma.PostSelect;

export const TERM_SELECT = {
  id: true,
  titleAr: true,
  titleEn: true,
  slug: true,
} satisfies Prisma.BlogTermSelect;

export type CardRecord = Prisma.PostGetPayload<{ select: typeof CARD_SELECT }>;

export type SummaryRecord = Prisma.PostGetPayload<{
  select: typeof SUMMARY_SELECT;
}>;

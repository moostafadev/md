import { formatPosterDate } from "@/shared/blog/poster";
import type { PosterAppearance } from "@/shared/blog/poster";
import type { Locale } from "@/shared/i18n/config";

import type { PosterPreviewData, PosterSource } from "./types";

export function buildPosterPreview(
  source: PosterSource,
  locale: Locale,
  appearance: PosterAppearance,
  themeColor: string,
): PosterPreviewData {
  const isArabic = locale === "ar";

  const title =
    (isArabic ? source.posterTitleAr : source.posterTitleEn)?.trim() ||
    (isArabic ? source.titleAr : source.titleEn) ||
    "";

  const text =
    (isArabic ? source.posterTextAr : source.posterTextEn)?.trim() ||
    (isArabic ? source.excerptAr : source.excerptEn) ||
    "";

  return {
    title,
    text,
    category: null,
    date: formatPosterDate(new Date(), locale),
    locale,
    appearance,
    themeColor,
  };
}

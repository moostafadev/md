import type { Service } from "@prisma/client";

import type { Locale } from "@/shared/i18n/config";

import type { AdminService, PublicService } from "./types";

export function toAdminService(record: Service): AdminService {
  return {
    id: record.id,
    titleAr: record.titleAr,
    titleEn: record.titleEn,
    descriptionAr: record.descriptionAr,
    descriptionEn: record.descriptionEn,
    seoTitleAr: record.seoTitleAr,
    seoTitleEn: record.seoTitleEn,
    seoDescriptionAr: record.seoDescriptionAr,
    seoDescriptionEn: record.seoDescriptionEn,
    keywordsAr: record.keywordsAr,
    keywordsEn: record.keywordsEn,
    imageUrl: record.imageUrl,
    order: record.order,
    active: record.active,
  };
}

export function toPublicService(
  record: Service,
  locale: Locale,
): PublicService {
  const isArabic = locale === "ar";

  return {
    id: record.id,
    title: isArabic ? record.titleAr : record.titleEn,
    description: isArabic ? record.descriptionAr : record.descriptionEn,
    seoTitle: isArabic ? record.seoTitleAr : record.seoTitleEn,
    seoDescription: isArabic
      ? record.seoDescriptionAr
      : record.seoDescriptionEn,
    keywords: isArabic ? record.keywordsAr : record.keywordsEn,
    imageUrl: record.imageUrl,
  };
}

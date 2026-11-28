import type { Product } from "@prisma/client";

import type { Locale } from "@/shared/i18n/config";

import type { AdminProduct, ProductImageRecord, PublicProduct } from "./types";

function toImages(record: Product): ProductImageRecord[] {
  return record.images
    .map(({ url, publicId, isMain }) => ({ url, publicId, isMain }))
    .sort((a, b) => Number(b.isMain) - Number(a.isMain));
}

export function toAdminProduct(record: Product): AdminProduct {
  return {
    id: record.id,
    titleAr: record.titleAr,
    titleEn: record.titleEn,
    descriptionAr: record.descriptionAr,
    descriptionEn: record.descriptionEn,
    previewUrl: record.previewUrl,
    images: toImages(record),
    seoTitleAr: record.seoTitleAr,
    seoTitleEn: record.seoTitleEn,
    seoDescriptionAr: record.seoDescriptionAr,
    seoDescriptionEn: record.seoDescriptionEn,
    keywordsAr: record.keywordsAr,
    keywordsEn: record.keywordsEn,
    order: record.order,
    active: record.active,
    comingSoon: record.comingSoon ?? false,
  };
}

export function toPublicProduct(
  record: Product,
  locale: Locale,
): PublicProduct {
  const isArabic = locale === "ar";

  return {
    id: record.id,
    title: isArabic ? record.titleAr : record.titleEn,
    description: isArabic ? record.descriptionAr : record.descriptionEn,
    previewUrl: record.previewUrl,
    images: toImages(record),
    seoTitle: isArabic ? record.seoTitleAr : record.seoTitleEn,
    seoDescription: isArabic
      ? record.seoDescriptionAr
      : record.seoDescriptionEn,
    keywords: isArabic ? record.keywordsAr : record.keywordsEn,
    comingSoon: record.comingSoon ?? false,
  };
}

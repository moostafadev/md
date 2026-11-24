import type { Project } from "@prisma/client";

import type { Locale } from "@/shared/i18n/config";

import type { AdminProject, ProjectImageRecord, PublicProject } from "./types";

function toImages(record: Project): ProjectImageRecord[] {
  return record.images
    .map(({ url, publicId, isMain }) => ({ url, publicId, isMain }))
    .sort((a, b) => Number(b.isMain) - Number(a.isMain));
}

export function toAdminProject(record: Project): AdminProject {
  return {
    id: record.id,
    titleAr: record.titleAr,
    titleEn: record.titleEn,
    descriptionAr: record.descriptionAr,
    descriptionEn: record.descriptionEn,
    techs: record.techs,
    githubUrl: record.githubUrl,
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
  };
}

export function toPublicProject(
  record: Project,
  locale: Locale,
): PublicProject {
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
    techs: record.techs,
    githubUrl: record.githubUrl,
    previewUrl: record.previewUrl,
    images: toImages(record).map((image) => image.url),
  };
}

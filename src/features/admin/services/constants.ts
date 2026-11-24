export const SERVICES_PATH = "/admin/services";

export const SERVICES_NEW_PATH = "/admin/services/new";

export const getServiceEditPath = (id: string) => `/admin/services/${id}/edit`;

export const SERVICE_TEXT_FIELDS = [
  "titleAr",
  "titleEn",
  "descriptionAr",
  "descriptionEn",
  "seoTitleAr",
  "seoTitleEn",
  "seoDescriptionAr",
  "seoDescriptionEn",
  "keywordsAr",
  "keywordsEn",
] as const;

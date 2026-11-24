export const PRODUCTS_PATH = "/admin/products";

export const PRODUCTS_NEW_PATH = "/admin/products/new";

export const getProductEditPath = (id: string) => `/admin/products/${id}/edit`;

export const PRODUCT_TEXT_FIELDS = [
  "titleAr",
  "titleEn",
  "descriptionAr",
  "descriptionEn",
  "previewUrl",
  "seoTitleAr",
  "seoTitleEn",
  "seoDescriptionAr",
  "seoDescriptionEn",
  "keywordsAr",
  "keywordsEn",
] as const;

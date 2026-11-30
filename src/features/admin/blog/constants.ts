export const BLOG_PATH = "/admin/blog";

export const BLOG_NEW_PATH = "/admin/blog/new";

export const BLOG_CATEGORIES_PATH = "/admin/blog/categories";

export const BLOG_TAGS_PATH = "/admin/blog/tags";

export const getPostEditPath = (id: string) => `/admin/blog/${id}/edit`;

export const POST_TEXT_FIELDS = [
  "titleAr",
  "titleEn",
  "slugAr",
  "slugEn",
  "excerptAr",
  "excerptEn",
  "categoryId",
  "status",
  "seoTitleAr",
  "seoTitleEn",
  "seoDescriptionAr",
  "seoDescriptionEn",
  "keywordsAr",
  "keywordsEn",
  "posterTitleAr",
  "posterTitleEn",
  "posterTextAr",
  "posterTextEn",
  "posterThemeColor",
] as const;

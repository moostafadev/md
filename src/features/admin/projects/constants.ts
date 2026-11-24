export const PROJECTS_PATH = "/admin/projects";

export const PROJECTS_NEW_PATH = "/admin/projects/new";

export const getProjectEditPath = (id: string) => `/admin/projects/${id}/edit`;

export const PROJECT_TEXT_FIELDS = [
  "titleAr",
  "titleEn",
  "descriptionAr",
  "descriptionEn",
  "techs",
  "githubUrl",
  "previewUrl",
  "seoTitleAr",
  "seoTitleEn",
  "seoDescriptionAr",
  "seoDescriptionEn",
  "keywordsAr",
  "keywordsEn",
] as const;

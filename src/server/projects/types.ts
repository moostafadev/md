export type ProjectImageRecord = {
  url: string;
  publicId: string;
  isMain: boolean;
};

export type AdminProject = {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  techs: string[];
  githubUrl: string | null;
  previewUrl: string | null;
  images: ProjectImageRecord[];
  seoTitleAr: string | null;
  seoTitleEn: string | null;
  seoDescriptionAr: string | null;
  seoDescriptionEn: string | null;
  keywordsAr: string | null;
  keywordsEn: string | null;
  order: number;
  active: boolean;
};

export type PublicProject = {
  id: string;
  title: string;
  description: string;
  seoTitle: string | null;
  seoDescription: string | null;
  keywords: string | null;
  techs: string[];
  githubUrl: string | null;
  previewUrl: string | null;
  images: string[];
};

export type ProjectImageChange = {
  keepIds: string[];
  files: File[];
  main: string;
};

export type AdminService = {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  seoTitleAr: string | null;
  seoTitleEn: string | null;
  seoDescriptionAr: string | null;
  seoDescriptionEn: string | null;
  keywordsAr: string | null;
  keywordsEn: string | null;
  imageUrl: string | null;
  order: number;
  active: boolean;
};

export type PublicService = {
  id: string;
  title: string;
  description: string;
  seoTitle: string | null;
  seoDescription: string | null;
  keywords: string | null;
  imageUrl: string | null;
};

export type ServiceImageChange = {
  file?: File;
  remove: boolean;
};

export type ProductImageRecord = {
  url: string;
  publicId: string;
  isMain: boolean;
};

export type AdminProduct = {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  previewUrl: string | null;
  images: ProductImageRecord[];
  seoTitleAr: string | null;
  seoTitleEn: string | null;
  seoDescriptionAr: string | null;
  seoDescriptionEn: string | null;
  keywordsAr: string | null;
  keywordsEn: string | null;
  order: number;
  active: boolean;
  comingSoon: boolean;
};

export type PublicProduct = {
  id: string;
  title: string;
  description: string;
  previewUrl: string | null;
  images: ProductImageRecord[];
  seoTitle: string | null;
  seoDescription: string | null;
  keywords: string | null;
  comingSoon: boolean;
};

export type ProductImageChange = {
  keepIds: string[];
  files: File[];
  main: string;
};

export type AdminService = {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl: string | null;
  order: number;
  active: boolean;
};

export type PublicService = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
};

export type ServiceImageChange = {
  file?: File;
  remove: boolean;
};

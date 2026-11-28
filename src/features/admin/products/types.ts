import type { AdminProduct } from "@/server/products/types";
import type { ImageProblem } from "@/shared/images/validate";

export type ProductFormValues = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  previewUrl: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  keywordsAr: string;
  keywordsEn: string;
  active: boolean;
  comingSoon: boolean;
};

export type ProductActionResult = { ok: true } | { ok: false; message: string };

export type OptimisticAction =
  | { type: "move"; from: number; to: number }
  | { type: "toggle"; id: string; active: boolean };

export type ProductImageDraft = {
  key: string;
  previewUrl: string;
  publicId?: string;
  file?: File;
};

export type ProductImagesProblem = ImageProblem | "limit";

export type ProductImagesInputProps = {
  images: ProductImageDraft[];
  mainKey: string;
  onAdd: (files: File[]) => ProductImagesProblem | null;
  onRemove: (key: string) => void;
  onSelectMain: (key: string) => void;
};

export type ProductFormProps = {
  product?: AdminProduct;
};

export type ProductsListProps = {
  products: AdminProduct[];
};

export type ProductItemProps = {
  product: AdminProduct;
  index: number;
  total: number;
  disabled: boolean;
  onMove: (toIndex: number) => void;
  onToggle: (active: boolean) => void;
};

export type DeleteProductDialogProps = {
  id: string;
  title: string;
};

export type ProductEditPageProps = {
  id: string;
};

import type { AdminService } from "@/server/services/types";

export type ServiceFormValues = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  keywordsAr: string;
  keywordsEn: string;
  active: boolean;
  image?: FileList;
};

export type ServiceActionResult = { ok: true } | { ok: false; message: string };

export type OptimisticAction =
  | { type: "move"; from: number; to: number }
  | { type: "toggle"; id: string; active: boolean };

export type TextLimits = {
  min: number;
  max: number;
};

export type TextRuleMessages = {
  required: string;
  length: string;
};

export type ServiceFormProps = {
  service?: AdminService;
};

export type ServicesListProps = {
  services: AdminService[];
};

export type ServiceItemProps = {
  service: AdminService;
  index: number;
  total: number;
  disabled: boolean;
  onMove: (toIndex: number) => void;
  onToggle: (active: boolean) => void;
};

export type DeleteServiceDialogProps = {
  id: string;
  title: string;
};

export type ServiceEditPageProps = {
  id: string;
};

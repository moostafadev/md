import type { AdminProject } from "@/server/projects/types";
import type { ImageProblem } from "@/shared/images/validate";

export type ProjectFormValues = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  techs: string;
  githubUrl: string;
  previewUrl: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  keywordsAr: string;
  keywordsEn: string;
  active: boolean;
};

export type ProjectActionResult = { ok: true } | { ok: false; message: string };

export type OptimisticAction =
  | { type: "move"; from: number; to: number }
  | { type: "toggle"; id: string; active: boolean };

export type ProjectImageDraft = {
  key: string;
  previewUrl: string;
  publicId?: string;
  file?: File;
};

export type ProjectImagesProblem = ImageProblem | "limit";

export type ProjectImagesInputProps = {
  images: ProjectImageDraft[];
  mainKey: string;
  onAdd: (files: File[]) => ProjectImagesProblem | null;
  onRemove: (key: string) => void;
  onSelectMain: (key: string) => void;
};

export type ProjectFormProps = {
  project?: AdminProject;
};

export type ProjectsListProps = {
  projects: AdminProject[];
};

export type ProjectItemProps = {
  project: AdminProject;
  index: number;
  total: number;
  disabled: boolean;
  onMove: (toIndex: number) => void;
  onToggle: (active: boolean) => void;
};

export type DeleteProjectDialogProps = {
  id: string;
  title: string;
};

export type ProjectEditPageProps = {
  id: string;
};

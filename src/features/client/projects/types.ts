import type { PublicProject } from "@/server/projects/types";
import type { Locale } from "@/shared/i18n/config";

import type { ProjectsLabels } from "./content";

export type ProjectsPageProps = {
  locale: Locale;
};

export type ProjectCardData = {
  number: string;
  title: string;
  category: string;
  description: string;
  accent: string;
};

export type ProjectCardProps = {
  project: PublicProject;
  labels: ProjectsLabels;
  headingAs?: "h2" | "h3";
  priority?: boolean;
};

export type ProjectGalleryProps = {
  images: string[];
  title: string;
  altTemplate: string;
};

export type ProjectCoverProps = {
  images: string[];
  title: string;
  labels: ProjectsLabels;
  priority?: boolean;
  autoReveal?: boolean;
};

export type ProjectSliderProps = ProjectCoverProps;

export type SliderControlsProps = {
  index: number;
  total: number;
  labels: ProjectsLabels;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
};

export type ProjectsJsonLdProps = {
  locale: Locale;
  projects: PublicProject[];
};

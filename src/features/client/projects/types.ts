import type { PublicProject } from "@/server/projects/types";
import type { Locale } from "@/shared/i18n/config";

import type { ProjectsLabels } from "./content";

export type ProjectsPageProps = {
  locale: Locale;
};

export type ProjectCardProps = {
  project: PublicProject;
  labels: ProjectsLabels;
  headingAs?: "h2" | "h3";
  priority?: boolean;
};

export type ProjectCoverProps = {
  images: string[];
  title: string;
  labels: ProjectsLabels;
  priority?: boolean;
};

export type ProjectGalleryProps = {
  images: string[];
  title: string;
  altTemplate: string;
};

export type ProjectsJsonLdProps = {
  locale: Locale;
  projects: PublicProject[];
};

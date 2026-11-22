import type { Locale } from "@/shared/i18n/config";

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

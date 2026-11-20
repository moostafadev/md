import { getT } from "@/shared/i18n/dictionaries";
import type { Locale } from "@/shared/i18n/config";

import type { ProjectCardData } from "./types";

export function getProjects(locale: Locale): ProjectCardData[] {
  const t = getT(locale);

  return [
    {
      number: "01",
      title: t.projects.storeTitle,
      category: t.projects.storeCategory,
      description: t.projects.storeDescription,
      accent: "bg-accent text-accent-foreground",
    },
    {
      number: "02",
      title: t.projects.dashboardTitle,
      category: t.projects.dashboardCategory,
      description: t.projects.dashboardDescription,
      accent: "bg-secondary text-secondary-foreground",
    },
    {
      number: "03",
      title: t.projects.platformTitle,
      category: t.projects.platformCategory,
      description: t.projects.platformDescription,
      accent: "bg-muted text-foreground",
    },
  ];
}

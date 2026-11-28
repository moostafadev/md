import { Gauge, Languages, MessagesSquare, Search } from "lucide-react";

import type { SectionTone, WhyMeIcons } from "./types";

export const FEATURED_PROJECTS_COUNT = 3;

export const LATEST_POSTS_COUNT = 3;

export const SECTION_TONE_CLASSES: Record<SectionTone, string> = {
  default: "bg-background",
  tinted: "bg-accent",
};

export const WHY_ME_ICONS: WhyMeIcons = {
  speed: Gauge,
  seo: Search,
  bilingual: Languages,
  communication: MessagesSquare,
};

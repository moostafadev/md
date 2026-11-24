import type { SectionTone } from "./types";

export const PRODUCT_KEYS = ["One", "Two", "Three"] as const;

export const FEATURED_PROJECTS_COUNT = 3;

export const SECTION_TONE_CLASSES: Record<SectionTone, string> = {
  default: "bg-background",
  tinted: "bg-accent",
};

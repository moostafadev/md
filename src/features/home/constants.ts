import type { SectionTone } from "./types";

export const SERVICE_KEYS = ["One", "Two", "Three", "Four"] as const;

export const PRODUCT_KEYS = ["One", "Two", "Three"] as const;

export const SECTION_TONE_CLASSES: Record<SectionTone, string> = {
  default: "bg-background",
  tinted: "bg-accent",
};

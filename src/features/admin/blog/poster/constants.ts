import type { LogoColor } from "@/components/custom/logo";

export const POSTER_TITLE_MAX = 100;

export const POSTER_TEXT_MAX = 240;

export const POSTER_THEME_COLOR_KEYS = [
  "primary",
  "blue",
  "red",
  "orange",
  "green",
  "teal",
  "yellow",
] as const satisfies readonly LogoColor[];

export const POSTER_EXPORT_FONT_WEIGHTS = [400, 500, 600, 700] as const;

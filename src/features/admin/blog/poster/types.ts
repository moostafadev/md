import type { PosterAppearance } from "@/shared/blog/poster";
import type { Locale } from "@/shared/i18n/config";

export type PosterPreviewData = {
  title: string;
  text: string;
  category: string | null;
  date: string;
  locale: Locale;
  appearance: PosterAppearance;
  themeColor: string;
};

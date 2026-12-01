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

export type PosterSource = {
  titleAr?: string;
  titleEn?: string;
  excerptAr?: string;
  excerptEn?: string;
  posterTitleAr?: string;
  posterTitleEn?: string;
  posterTextAr?: string;
  posterTextEn?: string;
};

export type PosterImages = {
  ar: Blob;
  en: Blob;
};

export type PosterStageHandle = {
  capture: (locale: Locale) => Promise<Blob>;
};

export type PosterCaptureHandle = {
  captureAll: () => Promise<PosterImages | null>;
};

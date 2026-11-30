import type { Locale } from "@/shared/i18n/config";

export type PosterTemplateKey = "MINIMAL" | "GRADIENT" | "EDITORIAL" | "DARK";

export const POSTER_TEMPLATES: PosterTemplateKey[] = [
  "MINIMAL",
  "GRADIENT",
  "EDITORIAL",
  "DARK",
];

export const POSTER_SIZE = { width: 1200, height: 630 } as const;
export const DEFAULT_POSTER_THEME_COLOR = "#2563eb";
export const POSTER_HEADER_MARKER_COLORS = [
  "#42d68a",
  "#f2c64b",
  "#f16b75",
] as const;

export type PosterLabels = {
  readMore: string;
  siteName: string;
};

export type PosterAppearance = "light" | "dark";

export type PosterContent = {
  title: string;
  text: string;
  category: string | null;
  date: string;
};

export type PosterTemplateProps = {
  locale: Locale;
  labels: PosterLabels;
  template: PosterTemplateKey;
  fontFamily?: string;
  appearance?: PosterAppearance;
  themeColor: string;
} & PosterContent;

export function isPosterThemeColor(
  value: string | null | undefined,
): value is string {
  return Boolean(value && /^#[\da-f]{6}$/i.test(value));
}

export function posterColorWithAlpha(color: string, alpha: number): string {
  if (!isPosterThemeColor(color)) {
    throw new TypeError("Poster theme color must be a six-digit hex value.");
  }

  const red = Number.parseInt(color.slice(1, 3), 16);
  const green = Number.parseInt(color.slice(3, 5), 16);
  const blue = Number.parseInt(color.slice(5, 7), 16);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export function getPosterPalette(appearance: PosterAppearance = "light") {
  const isDark = appearance === "dark";

  return {
    canvas: isDark ? "#1c2029" : "#f5f6f8",
    deepCanvas: isDark ? "#101318" : "#eef1f5",
    foreground: isDark ? "#f1f3f8" : "#171923",
    muted: isDark ? "#c4cad5" : "#4b5563",
    mutedSoft: isDark ? "#aeb6c4" : "#596273",
    surface: isDark ? "#242a35" : "#ffffff",
    surfaceAlt: isDark ? "#292e39" : "#e9edf4",
    header: isDark ? "#292e3b" : "#ffffff",
    headerForeground: isDark ? "#f1f3f8" : "#171923",
    border: isDark ? "#424858" : "#d6dbe4",
  };
}

export function getPosterAccentTextColor(
  color: string,
  appearance: PosterAppearance,
): string {
  if (appearance === "dark") return color;
  if (!isPosterThemeColor(color)) return color;

  const linearChannel = (channel: number) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };

  const luminance =
    0.2126 * linearChannel(Number.parseInt(color.slice(1, 3), 16)) +
    0.7152 * linearChannel(Number.parseInt(color.slice(3, 5), 16)) +
    0.0722 * linearChannel(Number.parseInt(color.slice(5, 7), 16));
  const contrast = 1.05 / (luminance + 0.05);

  return contrast >= 4.5 ? color : "#171923";
}

export type PosterTemplateComponentProps = Omit<
  PosterTemplateProps,
  "template"
>;

const LABELS: Record<Locale, PosterLabels> = {
  ar: { readMore: "اقرأ المزيد", siteName: "MD" },
  en: { readMore: "Read more", siteName: "MD" },
};

export function getPosterLabels(locale: Locale): PosterLabels {
  return LABELS[locale];
}

export function formatPosterDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

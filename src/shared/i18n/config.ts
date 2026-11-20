export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

export const localeLabels: Record<Locale, string> = {
  ar: "ع",
  en: "E",
};

export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  en: "English",
};

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);

export const getAlternateLocale = (locale: Locale): Locale =>
  locale === "ar" ? "en" : "ar";

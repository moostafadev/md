import type { Locale } from "@/shared/i18n/config";

export type ContentLabels = {
  copy: string;
  copied: string;
};

const labels: Record<Locale, ContentLabels> = {
  ar: { copy: "نسخ", copied: "تم النسخ" },
  en: { copy: "Copy", copied: "Copied" },
};

export function getContentLabels(locale: Locale) {
  return labels[locale];
}

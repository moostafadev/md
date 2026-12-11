import type { Locale } from "@/shared/i18n/config";

import { BLOG_TIME_ZONE } from "./constants";

export function formatPostDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    dateStyle: "medium",
    timeZone: BLOG_TIME_ZONE,
  }).format(new Date(iso));
}

export function formatPostDateTime(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: BLOG_TIME_ZONE,
  }).format(new Date(iso));
}

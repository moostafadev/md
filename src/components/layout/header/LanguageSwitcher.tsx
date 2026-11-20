"use client";

import { usePathname } from "next/navigation";

import {
  getAlternateLocale,
  localeLabels,
  localeNames,
} from "@/shared/i18n/config";
import { LocaleLink } from "@/shared/i18n/navigation";
import { stripLocale } from "@/shared/i18n/path";

import type { LanguageSwitcherProps } from "./types";

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target = getAlternateLocale(locale);

  return (
    <LocaleLink
      locale={target}
      href={stripLocale(pathname)}
      aria-label={localeNames[target]}
      className="icon-button"
    >
      {localeLabels[target]}
    </LocaleLink>
  );
}

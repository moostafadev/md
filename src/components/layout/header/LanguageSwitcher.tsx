"use client";

import { usePathname } from "next/navigation";

import { ButtonLink } from "@/components/custom/button";
import {
  getAlternateLocale,
  localeLabels,
  localeNames,
} from "@/shared/i18n/config";
import { stripLocale } from "@/shared/i18n/path";

import type { LanguageSwitcherProps } from "./types";

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target = getAlternateLocale(locale);

  return (
    <ButtonLink
      locale={target}
      href={stripLocale(pathname)}
      aria-label={localeNames[target]}
      variant="outline"
      size="icon"
    >
      {localeLabels[target]}
    </ButtonLink>
  );
}

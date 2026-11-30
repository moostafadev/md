import type { Locale } from "@/shared/i18n/config";

import type { PosterAppearance } from "./types";

export type PosterImageOptions = {
  version?: number;
  appearance?: PosterAppearance;
};

export function parsePosterAppearance(value: string | null): PosterAppearance {
  return value === "dark" ? "dark" : "light";
}

export function getPosterImagePath(
  locale: Locale,
  slug: string,
  { version, appearance }: PosterImageOptions = {},
): string {
  const params = new URLSearchParams();

  if (appearance === "dark") params.set("appearance", "dark");
  if (version) params.set("v", String(version));

  const query = params.toString();

  return `/api/blog/poster/${locale}/${encodeURIComponent(slug)}${
    query ? `?${query}` : ""
  }`;
}

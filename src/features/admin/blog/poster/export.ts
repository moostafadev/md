import { getFontEmbedCSS, toBlob } from "html-to-image";

import { getPosterFontFamilies } from "@/shared/blog/poster";
import type { Locale } from "@/shared/i18n/config";

import { POSTER_EXPORT_FONT_WEIGHTS } from "./constants";

const ARABIC_GLYPHS =
  /[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/g;
const LATIN_GLYPHS = /[A-Za-z0-9]/g;
const ARABIC_FAMILY = "IBM Plex Sans Arabic";

async function loadFonts(element: HTMLElement, locale: Locale) {
  const text = element.textContent?.trim() || "MD";
  const families = getPosterFontFamilies(locale);

  const loaded = await Promise.all(
    families.flatMap((family) => {
      const sample =
        family === ARABIC_FAMILY
          ? text.match(ARABIC_GLYPHS)?.join("") || "م"
          : text.match(LATIN_GLYPHS)?.join("") || "MD";

      return POSTER_EXPORT_FONT_WEIGHTS.map((weight) =>
        document.fonts.load(`${weight} 16px "${family}"`, sample),
      );
    }),
  );

  if (loaded.some((faces) => faces.length === 0)) {
    throw new Error(`Failed to load poster fonts: ${families.join(", ")}`);
  }

  await document.fonts.ready;
}

export function downloadPosterBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportPosterBlob(
  element: HTMLElement,
  locale: Locale,
): Promise<Blob> {
  await loadFonts(element, locale);

  const fontEmbedCSS = await getFontEmbedCSS(element, {
    preferredFontFormat: "woff2",
  });

  if (!fontEmbedCSS) {
    throw new Error("Poster font embedding returned no font data");
  }

  const blob = await toBlob(element, {
    pixelRatio: 1,
    cacheBust: true,
    preferredFontFormat: "woff2",
    fontEmbedCSS,
  });

  if (!blob) throw new Error("Poster PNG export returned no image");

  return blob;
}

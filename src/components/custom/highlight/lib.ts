import type { HighlightPart, HighlightVariant } from "./types";

export function getHighlightVariant(highlight?: string): HighlightVariant {
  return highlight && /\s/.test(highlight.trim()) ? "marker" : "sticker";
}

export function splitByHighlight(
  text: string,
  highlight?: string,
): HighlightPart[] {
  if (!highlight) return [{ value: text, highlighted: false }];

  return text.split(highlight).flatMap((value, index, chunks) => {
    const parts: HighlightPart[] = [];

    if (value) parts.push({ value, highlighted: false });

    if (index < chunks.length - 1) {
      parts.push({ value: highlight, highlighted: true });
    }

    return parts;
  });
}

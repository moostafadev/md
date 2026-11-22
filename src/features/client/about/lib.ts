import type { HighlightParts } from "./types";

export function splitHighlight(
  text: string,
  highlight: string,
): HighlightParts {
  const index = highlight ? text.indexOf(highlight) : -1;

  if (index < 0) return { before: text, match: "", after: "" };

  return {
    before: text.slice(0, index),
    match: highlight,
    after: text.slice(index + highlight.length),
  };
}

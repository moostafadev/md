import { splitHighlight } from "../lib";
import type { HighlightedTextProps } from "../types";

export function HighlightedText({ text, highlight }: HighlightedTextProps) {
  const { before, match, after } = splitHighlight(text, highlight);

  return (
    <>
      {before}
      {match && <span className="text-primary">{match}</span>}
      {after}
    </>
  );
}

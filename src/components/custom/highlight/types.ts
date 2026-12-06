import type { HTMLAttributes } from "react";

export type HighlightVariant = "sticker" | "marker";

export type HighlightProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: HighlightVariant;
};

export type HighlightedTextProps = {
  text: string;
  highlight?: string;
  className?: string;
};

export type HighlightPart = {
  value: string;
  highlighted: boolean;
};

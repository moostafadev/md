import type { HighlightVariant } from "./types";

export const HIGHLIGHT_CLASSES: Record<HighlightVariant, string> = {
  sticker: [
    "relative isolate inline-block px-[0.3em] text-primary-foreground",
    "before:pointer-events-none before:absolute before:inset-x-0 before:top-[0.1em] before:bottom-[0.05em] before:-z-10 before:-rotate-2 before:bg-primary sm:before:-rotate-3",
    "after:pointer-events-none after:absolute after:start-[0.12em] after:-end-[0.12em] after:top-[0.22em] after:-bottom-[0.07em] after:-z-20 after:-rotate-2 after:border-2 after:border-primary-text sm:after:-rotate-3",
    "forced-colors:text-[HighlightText] forced-colors:before:bg-[color:Highlight] forced-colors:after:border-[color:CanvasText]",
    "print:text-foreground print:before:hidden print:after:hidden",
  ].join(" "),
  marker: [
    "relative isolate inline-block px-[0.15em]",
    "before:pointer-events-none before:absolute before:inset-x-[-0.15em] before:top-[52%] before:bottom-[0.04em] before:-z-10 before:-skew-x-12 before:bg-[color-mix(in_srgb,var(--primary)_45%,var(--background))]",
    "forced-colors:before:hidden forced-colors:underline forced-colors:decoration-2 forced-colors:underline-offset-4",
    "print:before:hidden print:underline print:decoration-2 print:underline-offset-4",
  ].join(" "),
};

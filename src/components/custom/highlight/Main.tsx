import { HIGHLIGHT_CLASSES } from "./constants";
import type { HighlightProps } from "./types";

export function Highlight({
  children,
  variant = "sticker",
  className = "",
  ...props
}: HighlightProps) {
  return (
    <span {...props} className={`${HIGHLIGHT_CLASSES[variant]} ${className}`}>
      {children}
    </span>
  );
}

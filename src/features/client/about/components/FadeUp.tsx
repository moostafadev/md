import { FADE_UP } from "../constants";
import type { FadeUpProps } from "../types";

export function FadeUp({ children, delay = 0, className = "" }: FadeUpProps) {
  return (
    <div
      className={`${FADE_UP} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

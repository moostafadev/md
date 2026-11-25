import { FADE_UP } from "../constants";
import type { CodeLineProps } from "../types";

export function CodeLine({ children, order, indent = false }: CodeLineProps) {
  return (
    <span
      className={`block wrap-break-word ${indent ? "ps-3 sm:ps-4" : ""} ${FADE_UP}`}
      style={{ animationDelay: `${400 + order * 120}ms` }}
    >
      {children}
    </span>
  );
}

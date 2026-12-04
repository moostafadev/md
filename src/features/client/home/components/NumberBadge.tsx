import type { NumberBadgeProps } from "../types";

export function NumberBadge({ value, soon = false }: NumberBadgeProps) {
  return (
    <span
      className={`edge-shadow inline-flex min-w-9 items-center justify-center border-2 border-edge bg-card px-2 py-0.5 text-xs font-bold tabular-nums [--edge-shadow-size:3px] ${
        soon ? "text-primary-foreground" : "text-primary"
      }`}
    >
      {value}
    </span>
  );
}

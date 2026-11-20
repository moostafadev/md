import { Check, Spin } from "@/components/icons";

import { getButtonClassName } from "./lib";
import type { ButtonProps } from "./types";

export function Button({
  children,
  className,
  color,
  variant = "solid",
  size,
  loading = false,
  selected = false,
  type = "button",
  disabled,
  ...props
}: ButtonProps) {
  const isCard = variant === "card";

  return (
    <button
      {...props}
      type={type}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      aria-pressed={isCard ? selected : undefined}
      className={getButtonClassName({
        color,
        variant,
        size,
        selected,
        className,
      })}
    >
      {isCard && selected && (
        <span className="absolute -start-1.5 -top-1.5 flex size-5 items-center justify-center bg-primary text-primary-foreground shadow-sm">
          <Check className="size-3" />
        </span>
      )}

      {loading ? <Spin className="size-5" /> : children}
    </button>
  );
}

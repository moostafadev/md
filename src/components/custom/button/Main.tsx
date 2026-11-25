import { Check, Spin } from "@/components/icons";

import { getButtonClassName } from "./lib";
import type { ButtonProps } from "./types";

export function Button({
  children,
  className,
  color,
  variant = "solid",
  size,
  shadow,
  loading = false,
  selected = false,
  type = "button",
  disabled,
  "aria-pressed": ariaPressed,
  ...props
}: ButtonProps) {
  const isCard = variant === "card";

  return (
    <button
      {...props}
      type={type}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      aria-pressed={isCard ? selected : ariaPressed}
      className={getButtonClassName({
        color,
        variant,
        size,
        selected,
        shadow,
        className,
      })}
    >
      {isCard && selected && (
        <span className="absolute -inset-s-1.5 -top-1.5 flex size-5 items-center justify-center bg-primary text-primary-foreground edge-shadow">
          <Check className="size-3" />
        </span>
      )}

      {loading ? <Spin className="size-5" /> : children}
    </button>
  );
}

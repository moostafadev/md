import { LocaleLink } from "@/shared/i18n/navigation";

import { getButtonClassName } from "./lib";
import type { ButtonLinkProps } from "./types";

export function ButtonLink({
  className,
  color,
  variant,
  size,
  shadow,
  ...props
}: ButtonLinkProps) {
  return (
    <LocaleLink
      {...props}
      className={getButtonClassName({
        color,
        variant,
        size,
        shadow,
        className,
      })}
    />
  );
}

import { useId } from "react";

import { LOGO_SIZE_CLASSES } from "./constants";
import { LogoMark } from "./Mark";
import type { LogoProps } from "./types";

export function Logo({ size = "md", className = "", ...props }: LogoProps) {
  const clipId = `md-logo-slash-${useId().replace(/:/g, "")}`;

  return (
    <LogoMark
      clipId={clipId}
      className={`${LOGO_SIZE_CLASSES[size]} w-auto ${className}`}
      {...props}
    />
  );
}

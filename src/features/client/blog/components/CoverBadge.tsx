"use client";

import { m } from "motion/react";

import { BADGE_MOTION } from "../motion";
import type { CoverBadgeProps } from "../types";

export function CoverBadge({ children }: CoverBadgeProps) {
  return (
    <m.span
      {...BADGE_MOTION}
      className="inline-flex items-center gap-1.5 border border-foreground/15 bg-background/60 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-md"
    >
      <span aria-hidden="true" className="size-1.5 bg-primary" />
      {children}
    </m.span>
  );
}

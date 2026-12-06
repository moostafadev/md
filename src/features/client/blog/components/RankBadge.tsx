"use client";

import { m } from "motion/react";

import { BADGE_MOTION } from "../motion";
import type { RankBadgeProps } from "../types";

export function RankBadge({ rank }: RankBadgeProps) {
  return (
    <m.span
      {...BADGE_MOTION}
      aria-hidden="true"
      className="absolute start-0 bottom-0 border-t-2 border-e-2 border-edge bg-background/70 px-3 py-1 text-2xl leading-none font-black text-primary tabular-nums backdrop-blur-md md:px-4 md:py-1.5 md:text-3xl"
    >
      {String(rank).padStart(2, "0")}
    </m.span>
  );
}

import { m } from "motion/react";

import { CHEVRON_STROKE } from "./constants";
import { getChevronPath } from "./lib";
import { getChevronMotion } from "./motion";
import type { ChevronProps } from "./types";

export function Chevron({ side }: ChevronProps) {
  return (
    <m.path
      d={getChevronPath(side)}
      fill="none"
      stroke="currentColor"
      strokeWidth={CHEVRON_STROKE}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      {...getChevronMotion(side)}
    />
  );
}

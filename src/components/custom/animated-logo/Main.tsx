import { useId } from "react";
import { m } from "motion/react";

import { D_PATH, MD_LOGO_COLORS, M_PATH } from "@/components/custom/logo";

import { Chevron } from "./Chevron";
import {
  ASPECT_RATIO,
  FLIP_TRANSFORM,
  LEFT_CLIP,
  SLASH_CLIP,
  SLASH_POINTS,
  VIEWBOX,
} from "./constants";
import { getRevealMotion, introSlashMotion, logoSlashMotion } from "./motion";
import type { AnimatedLogoProps } from "./types";

export function AnimatedLogo({
  className = "",
  onComplete,
}: AnimatedLogoProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const leftClipId = `md-animated-left-${id}`;
  const slashClipId = `md-animated-slash-${id}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
      style={{ aspectRatio: ASPECT_RATIO }}
    >
      <defs>
        <clipPath id={leftClipId}>
          <rect {...LEFT_CLIP} />
        </clipPath>
        <clipPath id={slashClipId}>
          <rect {...SLASH_CLIP} />
        </clipPath>
      </defs>

      <Chevron side={-1} />
      <Chevron side={1} />

      <m.polygon
        points={SLASH_POINTS}
        fill={MD_LOGO_COLORS.blue}
        style={{ originY: 1 }}
        {...introSlashMotion}
      />

      <m.g {...getRevealMotion(1)}>
        <g clipPath={`url(#${leftClipId})`}>
          <path d={M_PATH} transform={FLIP_TRANSFORM} fill="currentColor" />
        </g>
      </m.g>

      <m.g {...getRevealMotion(-1)} onAnimationComplete={onComplete}>
        <g transform={FLIP_TRANSFORM} fill="currentColor" stroke="none">
          <path d={D_PATH} />
        </g>
      </m.g>

      <m.g {...logoSlashMotion}>
        <g clipPath={`url(#${slashClipId})`}>
          <path
            d={M_PATH}
            transform={FLIP_TRANSFORM}
            fill={MD_LOGO_COLORS.blue}
            stroke="none"
          />
        </g>
      </m.g>
    </svg>
  );
}

"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";

import { SPLIT_CLIP_END, SPLIT_CLIP_START } from "../constants";
import {
  BAND_END_VARIANTS,
  BAND_START_VARIANTS,
  END_HALF_VARIANTS,
  PREVIEW_VARIANTS,
  START_HALF_VARIANTS,
} from "../motion";
import { CoverHalf } from "./CoverHalf";

type CoverSplitProps = {
  logo: string;
  alt: string;
  priority?: boolean;
  children: ReactNode;
};

export function CoverSplit({
  logo,
  alt,
  priority = false,
  children,
}: CoverSplitProps) {
  return (
    <>
      <m.div variants={PREVIEW_VARIANTS} className="absolute inset-0 z-0">
        {children}
      </m.div>

      <div className="pointer-events-none absolute inset-0 z-20">
        <CoverHalf
          logo={logo}
          alt={alt}
          priority={priority}
          clipPath={SPLIT_CLIP_START}
          halfVariants={START_HALF_VARIANTS}
          bandVariants={BAND_START_VARIANTS}
        />

        <CoverHalf
          logo={logo}
          alt=""
          priority={priority}
          clipPath={SPLIT_CLIP_END}
          halfVariants={END_HALF_VARIANTS}
          bandVariants={BAND_END_VARIANTS}
        />
      </div>
    </>
  );
}

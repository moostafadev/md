"use client";

import Image from "next/image";
import { m } from "motion/react";
import type { Variants } from "motion/react";

import { COVER_SIZES } from "../constants";

type CoverHalfProps = {
  logo: string;
  alt: string;
  priority: boolean;
  clipPath: string;
  halfVariants: Variants;
  bandVariants: Variants;
};

export function CoverHalf({
  logo,
  alt,
  priority,
  clipPath,
  halfVariants,
  bandVariants,
}: CoverHalfProps) {
  return (
    <m.div
      variants={halfVariants}
      style={{ clipPath }}
      className="absolute -inset-px bg-card will-change-transform"
    >
      <Image
        src={logo}
        alt={alt}
        fill
        priority={priority}
        sizes={COVER_SIZES}
        className="object-contain p-8 sm:p-10"
      />

      <div className="absolute inset-0 bg-gradient-to-br from-background/10 via-transparent to-primary/10" />

      <m.div variants={bandVariants} className="absolute inset-0 bg-primary" />
    </m.div>
  );
}

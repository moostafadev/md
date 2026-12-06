"use client";

import { m } from "motion/react";

import { MEDIA_VARIANTS } from "../motion";
import type { CardMediaProps } from "../types";

export function CardMedia({ children }: CardMediaProps) {
  return (
    <m.div variants={MEDIA_VARIANTS} className="absolute inset-0">
      {children}
    </m.div>
  );
}

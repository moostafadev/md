"use client";

import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";

import {
  REVEAL_DISTANCE,
  REVEAL_DURATION,
  REVEAL_EASE,
  REVEAL_IMMEDIATE_CLASS,
  REVEAL_VIEWPORT,
} from "./constants";
import type { RevealProps } from "./types";

export function Reveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: RevealProps) {
  if (immediate) {
    return (
      <div
        className={`${REVEAL_IMMEDIATE_CLASS} ${className}`}
        style={{ animationDelay: `${Math.round(delay * 1000)}ms` }}
      >
        {children}
      </div>
    );
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <m.div
          initial={{ opacity: 0, y: REVEAL_DISTANCE }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: REVEAL_DURATION, delay, ease: REVEAL_EASE }}
          className={className}
        >
          {children}
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}

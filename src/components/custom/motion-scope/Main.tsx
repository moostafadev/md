"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

import type { MotionScopeProps } from "./types";

export function MotionScope({ children }: MotionScopeProps) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

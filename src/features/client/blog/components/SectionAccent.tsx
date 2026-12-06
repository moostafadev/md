"use client";

import { m } from "motion/react";

import { MotionScope } from "@/components/custom/motion-scope";

import { ACCENT_MOTION } from "../motion";

export function SectionAccent() {
  return (
    <MotionScope>
      <m.span
        {...ACCENT_MOTION}
        aria-hidden="true"
        style={{ originY: 0 }}
        className="absolute inset-y-0 start-0 w-1 bg-primary"
      />
    </MotionScope>
  );
}

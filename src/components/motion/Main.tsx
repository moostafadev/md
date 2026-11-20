"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";

import type { PageTransitionProps } from "./types";

let hasHydrated = false;

export function PageTransition({ children }: PageTransitionProps) {
  const [skipInitial] = useState(() => !hasHydrated);

  useEffect(() => {
    hasHydrated = true;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={skipInitial ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex min-h-screen flex-col"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

"use client";

import { m } from "motion/react";

import { MotionScope } from "@/components/custom/motion-scope";

import type { HoverScopeProps } from "../types";

const COMPONENTS = { div: m.div, article: m.article } as const;

export function HoverScope({
  as = "div",
  className = "",
  children,
}: HoverScopeProps) {
  const Component = COMPONENTS[as];

  return (
    <MotionScope>
      <Component
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap="hover"
        className={className}
      >
        {children}
      </Component>
    </MotionScope>
  );
}

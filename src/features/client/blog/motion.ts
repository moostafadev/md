import type { MotionProps, Variants } from "motion/react";

export const BLOG_EASE = [0.22, 1, 0.36, 1] as const;

export const BLOG_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 28,
} as const;

export const NAV_INDICATOR_SPRING = {
  stiffness: 360,
  damping: 36,
  mass: 0.9,
} as const;

export const MEDIA_VARIANTS: Variants = {
  rest: { scale: 1, transition: { duration: 0.5, ease: BLOG_EASE } },
  hover: { scale: 1.06, transition: { duration: 0.8, ease: BLOG_EASE } },
};

export const ARROW_VARIANTS: Variants = {
  rest: { x: 0, y: 0, transition: BLOG_SPRING },
  hover: { x: 2, y: -2, transition: BLOG_SPRING },
};

export const BADGE_MOTION: MotionProps = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { ...BLOG_SPRING, delay: 0.2 },
};

export const ACCENT_MOTION: MotionProps = {
  initial: { scaleY: 0 },
  whileInView: { scaleY: 1 },
  viewport: { once: true, margin: "0px 0px -80px 0px" },
  transition: { duration: 0.6, ease: BLOG_EASE },
};

export const ERROR_MOTION: MotionProps = {
  initial: { opacity: 0, y: -6 },
  animate: { opacity: 1, y: 0 },
  transition: BLOG_SPRING,
};

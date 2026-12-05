import type { Transition, Variants } from "motion/react";

export const COVER_EASE = [0.22, 1, 0.36, 1] as const;

export const SLIDE_TRANSITION: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 36,
  mass: 0.9,
};

const BAND_COLLAPSED = "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)";
const BAND_START_FULL = "polygon(63% 0%, 58.5% 0%, 34.5% 100%, 39% 100%)";
const BAND_END_FULL = "polygon(61% 0%, 65.5% 0%, 41.5% 100%, 37% 100%)";

export const BAND_START_VARIANTS: Variants = {
  closed: {
    clipPath: BAND_COLLAPSED,
    transition: { duration: 0.3, delay: 0.45, ease: COVER_EASE },
  },
  open: {
    clipPath: BAND_START_FULL,
    transition: { duration: 0.35, ease: COVER_EASE },
  },
};

export const BAND_END_VARIANTS: Variants = {
  closed: {
    clipPath: BAND_COLLAPSED,
    transition: { duration: 0.3, delay: 0.45, ease: COVER_EASE },
  },
  open: {
    clipPath: BAND_END_FULL,
    transition: { duration: 0.35, ease: COVER_EASE },
  },
};

export const START_HALF_VARIANTS: Variants = {
  closed: {
    x: "0%",
    y: "0%",
    transition: { duration: 0.65, ease: COVER_EASE },
  },
  open: {
    x: "-102%",
    y: "-32%",
    transition: { duration: 0.95, delay: 0.3, ease: COVER_EASE },
  },
};

export const END_HALF_VARIANTS: Variants = {
  closed: {
    x: "0%",
    y: "0%",
    transition: { duration: 0.65, ease: COVER_EASE },
  },
  open: {
    x: "102%",
    y: "32%",
    transition: { duration: 0.95, delay: 0.3, ease: COVER_EASE },
  },
};

export const PREVIEW_VARIANTS: Variants = {
  closed: {
    opacity: 0,
    scale: 1.1,
    transition: {
      opacity: { duration: 0, delay: 0.75 },
      scale: { duration: 0.7, ease: COVER_EASE },
    },
  },
  open: {
    opacity: 1,
    scale: 1,
    transition: {
      opacity: { duration: 0 },
      scale: { duration: 1.2, delay: 0.25, ease: COVER_EASE },
    },
  },
};

export function getRevealProps(autoReveal: boolean) {
  return {
    initial: "closed",
    animate: autoReveal ? "open" : "closed",
    whileHover: "open",
    whileFocus: "open",
  } as const;
}

import type { TargetAndTransition } from "motion/react";

export const FAQ_CHAT_TIMING = {
  min: 600,
  max: 1600,
  base: 450,
  perCharacter: 4,
  notFound: 700,
} as const;

export const FAQ_CHAT_MOTION = {
  open: { type: "spring", stiffness: 380, damping: 32, mass: 0.8 },
  close: { duration: 0.18, ease: "easeIn" },
  message: { type: "spring", stiffness: 420, damping: 28 },
  icon: { duration: 0.15 },
  backdrop: { duration: 0.2 },
} as const;

export const FAQ_CHAT_PANEL_VARIANTS = {
  open: (): TargetAndTransition => ({
    visibility: "visible",
    opacity: 1,
    scale: 1,
    y: 0,
    transition: FAQ_CHAT_MOTION.open,
  }),
  closed: (isMobile: boolean): TargetAndTransition => ({
    opacity: isMobile ? 1 : 0,
    scale: isMobile ? 1 : 0.94,
    y: isMobile ? "100%" : 32,
    transition: FAQ_CHAT_MOTION.close,
    transitionEnd: { visibility: "hidden" },
  }),
};

export const FAQ_CHAT_MOBILE_QUERY = "(max-width: 767px)";

export const FAQ_CHAT_CONTACT_PATH = "/contact";

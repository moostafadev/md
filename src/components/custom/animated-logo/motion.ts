import type { MotionProps } from "motion/react";

import { LOGO_EASE } from "./constants";
import type { ChevronSide } from "./types";

type LogoMotion = Pick<MotionProps, "initial" | "animate" | "transition">;

const SOFT_EASE = [0.4, 0, 0.2, 1] as const;
const PULL_EASE = [0.25, 0.6, 0.35, 1] as const;
const ELASTIC_EASE = [0.3, 2, 0.45, 1] as const;

const INTRO_DURATION = 0.07;
const HOLD_UNTIL = 0.09;
const PULL_DURATION = 0.12;
const RELEASE_DURATION = 0.1;
const VANISH_DELAY = 0.03;
const SLASH_INTRO_DURATION = 0.07;
const REVEAL_OVERLAP = 0.03;
const REVEAL_DURATION = 0.16;
const REVEAL_STAGGER = 0.015;

const PULL_END = HOLD_UNTIL + PULL_DURATION;
const RELEASE_END = PULL_END + RELEASE_DURATION;
const VANISH_FROM = PULL_END + VANISH_DELAY;
const REVEAL_AT = RELEASE_END - REVEAL_OVERLAP;

export const LOGO_ANIMATION_DURATION =
  REVEAL_AT + REVEAL_DURATION + REVEAL_STAGGER;

const CHEVRON_TRAVEL_IN = 80;
const PULL_DISTANCE = 90;
const REVEAL_TRAVEL = 44;
const SLASH_START_SCALE = 0.55;
const CONTAINER_START_SCALE = 0.94;

export const containerMotion: LogoMotion = {
  initial: { scale: CONTAINER_START_SCALE },
  animate: { scale: 1 },
  transition: { duration: LOGO_ANIMATION_DURATION, ease: LOGO_EASE },
};

export const introSlashMotion: LogoMotion = {
  initial: { opacity: 0, scaleY: SLASH_START_SCALE },
  animate: { opacity: [0, 1, 1, 0], scaleY: 1 },
  transition: {
    scaleY: { duration: SLASH_INTRO_DURATION, ease: LOGO_EASE },
    opacity: {
      duration: LOGO_ANIMATION_DURATION,
      times: [
        0,
        SLASH_INTRO_DURATION / LOGO_ANIMATION_DURATION,
        REVEAL_AT / LOGO_ANIMATION_DURATION,
        1,
      ],
      ease: ["easeOut", "linear", SOFT_EASE],
    },
  },
};

export const logoSlashMotion: LogoMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay: REVEAL_AT, duration: REVEAL_DURATION, ease: SOFT_EASE },
};

export function getChevronMotion(side: ChevronSide): LogoMotion {
  return {
    initial: { x: -side * CHEVRON_TRAVEL_IN, opacity: 0 },
    animate: {
      x: [-side * CHEVRON_TRAVEL_IN, 0, 0, side * PULL_DISTANCE, 0],
      opacity: [0, 1, 1, 1, 0],
    },
    transition: {
      x: {
        duration: RELEASE_END,
        times: [
          0,
          INTRO_DURATION / RELEASE_END,
          HOLD_UNTIL / RELEASE_END,
          PULL_END / RELEASE_END,
          1,
        ],
        ease: [LOGO_EASE, "linear", PULL_EASE, ELASTIC_EASE],
      },
      opacity: {
        duration: RELEASE_END,
        times: [
          0,
          INTRO_DURATION / RELEASE_END,
          PULL_END / RELEASE_END,
          VANISH_FROM / RELEASE_END,
          1,
        ],
        ease: ["easeOut", "linear", "linear", "easeIn"],
      },
    },
  };
}

export function getRevealMotion(side: ChevronSide): LogoMotion {
  const delay = REVEAL_AT + (side === 1 ? 0 : REVEAL_STAGGER);

  return {
    initial: { x: side * REVEAL_TRAVEL, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: {
      x: { delay, duration: REVEAL_DURATION, ease: ELASTIC_EASE },
      opacity: { delay, duration: REVEAL_DURATION * 0.6, ease: SOFT_EASE },
    },
  };
}

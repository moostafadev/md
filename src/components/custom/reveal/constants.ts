export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const REVEAL_DURATION = 0.5;

export const REVEAL_DISTANCE = 24;

export const REVEAL_VIEWPORT = {
  once: true,
  margin: "0px 0px -80px 0px",
} as const;

export const REVEAL_IMMEDIATE_CLASS =
  "motion-safe:animate-[hero-fade-up_0.6s_cubic-bezier(0.22,1,0.36,1)_both]";

export const STAGGER_STEP = 0.08;

export const STAGGER_COLUMNS = 3;

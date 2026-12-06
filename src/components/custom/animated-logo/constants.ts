import {
  SLASH_START_X,
  VB_H,
  VB_W,
  VB_X,
  VB_Y,
  VIEWBOX_H,
} from "@/components/custom/logo";

export const LOGO_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWBOX = `${VB_X} ${VB_Y} ${VB_W} ${VB_H}`;

export const ASPECT_RATIO = `${VB_W} / ${VB_H}`;

export const FLIP_TRANSFORM = `translate(0,${VIEWBOX_H}) scale(0.1,-0.1)`;

export const CENTER_Y = VB_Y + VB_H / 2;

const SLASH_TOP_LEFT_X = 809;
const SLASH_WIDTH = 220;
const SLASH_SLOPE = -0.74;
const SLASH_RUN = Math.round(SLASH_SLOPE * VB_H);

export const SLASH_POINTS = [
  [SLASH_TOP_LEFT_X, VB_Y],
  [SLASH_TOP_LEFT_X + SLASH_WIDTH, VB_Y],
  [SLASH_TOP_LEFT_X + SLASH_WIDTH + SLASH_RUN, VB_Y + VB_H],
  [SLASH_TOP_LEFT_X + SLASH_RUN, VB_Y + VB_H],
]
  .map(([x, y]) => `${x},${y}`)
  .join(" ");

export const SLASH_CENTER_X =
  SLASH_TOP_LEFT_X + SLASH_WIDTH / 2 + SLASH_RUN / 2;

const SEAM_OVERLAP = 2;

export const LEFT_CLIP = {
  x: VB_X,
  y: VB_Y,
  width: SLASH_START_X - VB_X + SEAM_OVERLAP,
  height: VB_H,
} as const;

export const SLASH_CLIP = {
  x: SLASH_START_X,
  y: VB_Y,
  width: VB_X + VB_W - SLASH_START_X,
  height: VB_H,
} as const;

export const CHEVRON_STROKE = 150;

export const CHEVRON_ARM = 185;

export const CHEVRON_TIP_DISTANCE = 545;

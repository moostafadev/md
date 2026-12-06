import {
  CENTER_Y,
  CHEVRON_ARM,
  CHEVRON_TIP_DISTANCE,
  SLASH_CENTER_X,
} from "./constants";
import type { ChevronSide } from "./types";

export function getChevronPath(side: ChevronSide) {
  const tipX = SLASH_CENTER_X + side * CHEVRON_TIP_DISTANCE;
  const endX = tipX - side * CHEVRON_ARM;

  return `M${endX} ${CENTER_Y - CHEVRON_ARM}L${tipX} ${CENTER_Y}L${endX} ${CENTER_Y + CHEVRON_ARM}`;
}

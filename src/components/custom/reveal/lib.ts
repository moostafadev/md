import { STAGGER_COLUMNS, STAGGER_STEP } from "./constants";

export function getStaggerDelay(index: number) {
  return (index % STAGGER_COLUMNS) * STAGGER_STEP;
}

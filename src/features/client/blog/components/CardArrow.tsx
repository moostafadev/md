import { ArrowUpRight } from "lucide-react";

import { CARD_STYLES } from "../constants";

export function CardArrow() {
  return (
    <span aria-hidden="true" className={CARD_STYLES.arrow}>
      <ArrowUpRight className="size-4 rtl:-scale-x-100" />
    </span>
  );
}

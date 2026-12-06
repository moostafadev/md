"use client";

import { ArrowUpRight } from "lucide-react";
import { m } from "motion/react";

import { CARD_STYLES } from "../constants";
import { ARROW_VARIANTS } from "../motion";

export function CardArrow() {
  return (
    <span aria-hidden="true" className={CARD_STYLES.arrow}>
      <m.span variants={ARROW_VARIANTS} className="flex">
        <ArrowUpRight className="size-4" />
      </m.span>
    </span>
  );
}

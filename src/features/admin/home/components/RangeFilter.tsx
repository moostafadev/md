import Link from "next/link";

import { getButtonClassName } from "@/components/custom/button";

import { RANGE_LABELS, RANGES } from "../constants";
import { HOME_CONTENT } from "../content";
import { getHomeHref } from "../lib";
import type { RangeFilterProps } from "../types";

export function RangeFilter({ active, visitorId }: RangeFilterProps) {
  return (
    <nav aria-label={HOME_CONTENT.rangeLabel} className="w-full min-w-0">
      <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {RANGES.map((range) => {
          const isActive = range === active;

          return (
            <li key={range} className="min-w-0">
              <Link
                href={getHomeHref(range, visitorId)}
                aria-current={isActive ? "page" : undefined}
                className={getButtonClassName({
                  variant: isActive ? "solid" : "outline",
                  color: isActive ? "MAIN" : "NEUTRAL",
                  size: "sm",
                  className: "w-full sm:w-auto",
                })}
              >
                {RANGE_LABELS[range]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

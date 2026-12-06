"use client";

import { m } from "motion/react";

import { MotionScope } from "@/components/custom/motion-scope";

import { NAV_STYLES } from "../constants";
import { useNavIndicator } from "../hooks/useNavIndicator";
import { useSectionNav } from "../hooks/useSectionNav";
import type { SectionNavProps } from "../types";

export function SectionNav({ items, label }: SectionNavProps) {
  const { active, navRef, listRef, select } = useSectionNav(items);
  const indicator = useNavIndicator(listRef, active);

  return (
    <nav
      ref={navRef}
      aria-label={label}
      className="sticky top-14 z-30 w-full bg-background/90 py-2 backdrop-blur-md md:top-16 md:py-3"
    >
      <MotionScope>
        <div ref={listRef} className={NAV_STYLES.list}>
          <m.span
            aria-hidden="true"
            style={indicator}
            className={NAV_STYLES.indicator}
          />

          {items.map((item) => {
            const selected = item.id === active;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={selected ? "true" : undefined}
                className={`${NAV_STYLES.item} ${
                  selected ? NAV_STYLES.itemActive : NAV_STYLES.itemIdle
                }`}
                onClick={() => select(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </MotionScope>
    </nav>
  );
}

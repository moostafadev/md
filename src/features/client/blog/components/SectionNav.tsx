"use client";

import { Button } from "@/components/custom/button";

import { useSectionNav } from "../hooks/useSectionNav";
import type { SectionNavProps } from "../types";

export function SectionNav({ items, label }: SectionNavProps) {
  const { active, navRef, listRef, select } = useSectionNav(items);

  return (
    <nav
      ref={navRef}
      aria-label={label}
      className="sticky top-14 z-30 w-full bg-background/90 py-2 backdrop-blur-md md:top-16 md:py-3"
    >
      <div
        ref={listRef}
        className="container flex gap-2 overflow-x-auto scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const selected = item.id === active;

          return (
            <Button
              key={item.id}
              size="sm"
              color={selected ? "MAIN" : "NEUTRAL"}
              variant={selected ? "solid" : "soft"}
              aria-current={selected ? "true" : undefined}
              className="shrink-0"
              onClick={() => select(item.id)}
            >
              {item.label}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}

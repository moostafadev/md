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
      className="sticky top-14.25 z-30 w-full border-b border-border bg-background/90 py-2 backdrop-blur-md md:hidden"
    >
      <div
        ref={listRef}
        className="flex gap-2 overflow-x-auto px-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const selected = item.id === active;

          return (
            <Button
              key={item.id}
              size="xs"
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

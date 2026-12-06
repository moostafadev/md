"use client";

import { useEffect, useState } from "react";

import { Card } from "@/components/custom/card";

import type { PostTocProps } from "../types";

const INDENT = { 2: "", 3: "ps-3", 4: "ps-6" } as const;

const ACTIVE_OFFSET = 112;

export function PostToc({ items, title }: PostTocProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      let current = items[0].id;

      for (const item of items) {
        const element = document.getElementById(item.id);

        if (element && element.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = item.id;
        }
      }

      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <Card className="flex flex-col gap-3 p-4">
      <h2 className="text-sm font-semibold text-primary">{title}</h2>

      <nav aria-label={title}>
        <ul className="flex max-h-[60vh] flex-col gap-1 overflow-y-auto">
          {items.map((item) => {
            const selected = item.id === active;

            return (
              <li key={item.id} className={INDENT[item.level]}>
                <a
                  href={`#${item.id}`}
                  aria-current={selected ? "true" : undefined}
                  className={`block border-s-2 px-3 py-1 text-sm leading-6 transition-colors duration-200 ${
                    selected
                      ? "border-primary bg-primary/10 font-semibold text-primary"
                      : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </Card>
  );
}

"use client";

import { motion } from "motion/react";

import { LocaleLink } from "@/shared/i18n/navigation";

import { NAV_SPRING } from "./constants";
import { NavIcon } from "./NavIcon";
import { useIsActive } from "./useIsActive";
import { useNavHeight } from "./useNavHeight";
import type { NavListProps } from "./types";

export function MobileNav({ items, locale, label }: NavListProps) {
  const isActive = useIsActive(locale);
  const ref = useNavHeight<HTMLElement>();

  return (
    <nav
      ref={ref}
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="flex items-stretch">
        {items.map((item) => {
          const active = isActive(item.href);

          return (
            <li key={item.key} className="flex flex-1">
              <LocaleLink
                href={item.href}
                className="mobile-nav-link"
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-indicator"
                    transition={NAV_SPRING}
                    className="absolute inset-x-4 -top-px h-0.5 bg-primary"
                  />
                )}

                <NavIcon name={item.key} />

                <span>{item.label}</span>
              </LocaleLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

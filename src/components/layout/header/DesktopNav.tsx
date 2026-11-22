"use client";

import { LocaleLink } from "@/shared/i18n/navigation";
import { useIsActive } from "./useIsActive";
import type { NavListProps } from "./types";

export function DesktopNav({ items, locale, label }: NavListProps) {
  const isActive = useIsActive(locale);

  return (
    <nav aria-label={label} className="hidden md:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const active = isActive(item.href);

          return (
            <li key={item.key}>
              <LocaleLink
                href={item.href}
                className="nav-link"
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </LocaleLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

"use client";

import { LocaleLink } from "@/shared/i18n/navigation";

import { NavIcon } from "./NavIcon";
import { useIsActive } from "./useIsActive";
import { useNavHeight } from "./useNavHeight";
import type { NavListProps } from "./types";

export function MobileNav({ items, locale, label }: NavListProps) {
  const isActive = useIsActive(locale);
  const ref = useNavHeight<HTMLElement>();
  const activeIndex = items.findIndex((item) => isActive(item.href));
  const hasActive = activeIndex >= 0;

  return (
    <nav
      ref={ref}
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="relative flex items-stretch [--dir:1] rtl:[--dir:-1]">
        <li
          aria-hidden="true"
          className="pointer-events-none absolute -top-px start-0 h-0.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            width: `${100 / items.length}%`,
            opacity: hasActive ? 1 : 0,
            transform: `translateX(calc(${Math.max(activeIndex, 0)} * 100% * var(--dir)))`,
          }}
        >
          <span className="mx-4 block h-full bg-primary" />
        </li>

        {items.map((item) => (
          <li key={item.key} className="flex flex-1">
            <LocaleLink
              href={item.href}
              className="mobile-nav-link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              <NavIcon name={item.key} />

              <span>{item.label}</span>
            </LocaleLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

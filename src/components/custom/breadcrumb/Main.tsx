"use client";

import { ChevronRight, Home } from "lucide-react";

import { LocaleLink } from "@/shared/i18n/navigation";
import type { BreadcrumbProps } from "./types";

const homeClassName =
  "flex size-9 items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground";

export default function Breadcrumb({
  items,
  className = "",
  homeHref = "/",
  homeLabel = "Home",
  linkComponent: LinkComponent = LocaleLink,
}: BreadcrumbProps) {
  const isHomeCurrent = items.length === 0;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`w-full min-w-0 overflow-x-auto ${className}`}
    >
      <ol className="flex w-max min-w-full items-center gap-2 text-sm">
        <li className="flex shrink-0 items-center">
          {isHomeCurrent ? (
            <span
              aria-current="page"
              aria-label={homeLabel}
              className="flex size-9 items-center justify-center text-primary"
            >
              <Home aria-hidden="true" className="size-4" />
            </span>
          ) : (
            <LinkComponent
              href={homeHref}
              aria-label={homeLabel}
              className={homeClassName}
            >
              <Home aria-hidden="true" className="size-4" />
            </LinkComponent>
          )}
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex shrink-0 items-center gap-2">
              <ChevronRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground/50 rtl:rotate-180"
              />
              {isLast ? (
                <span
                  aria-current="page"
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-foreground"
                >
                  {item.icon}
                  {item.label}
                </span>
              ) : item.href ? (
                <LinkComponent
                  href={item.href}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground hover:text-primary"
                >
                  {item.icon}
                  {item.label}
                </LinkComponent>
              ) : (
                <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground">
                  {item.icon}
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

"use client";

import { ChevronRight, Home } from "lucide-react";

import { LocaleLink } from "@/shared/i18n/navigation";
import type { BreadcrumbProps } from "./types";

export default function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={`w-full overflow-x-auto ${className}`}>
      <ol className="flex w-max min-w-full items-center gap-2 text-sm">
        <li className="flex shrink-0 items-center">
          <LocaleLink href="/" aria-label="Home" className="flex size-9 items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground">
            <Home aria-hidden="true" className="size-4" />
          </LocaleLink>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex shrink-0 items-center gap-2">
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground/50 rtl:rotate-180" />
              {isLast ? (
                <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-foreground">{item.icon}{item.label}</span>
              ) : item.href ? (
                <LocaleLink href={item.href} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground hover:text-primary">{item.icon}{item.label}</LocaleLink>
              ) : (
                <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground">{item.icon}{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

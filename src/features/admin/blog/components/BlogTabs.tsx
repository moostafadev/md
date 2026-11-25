"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getButtonClassName } from "@/components/custom/button";

import { BLOG_CATEGORIES_PATH, BLOG_PATH, BLOG_TAGS_PATH } from "../constants";
import { BLOG_CONTENT } from "../content";

const ITEMS = [
  { key: "posts", href: BLOG_PATH },
  { key: "categories", href: BLOG_CATEGORIES_PATH },
  { key: "tags", href: BLOG_TAGS_PATH },
] as const;

export function BlogTabs() {
  const pathname = usePathname();
  const content = BLOG_CONTENT.tabs;

  const isActive = (href: string) =>
    href === BLOG_PATH
      ? !pathname.startsWith(BLOG_CATEGORIES_PATH) &&
        !pathname.startsWith(BLOG_TAGS_PATH)
      : pathname.startsWith(href);

  return (
    <nav aria-label={content.label}>
      <ul className="flex flex-wrap gap-2">
        {ITEMS.map(({ key, href }) => {
          const active = isActive(href);

          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={getButtonClassName({
                  variant: active ? "solid" : "outline",
                  color: active ? "MAIN" : "NEUTRAL",
                  size: "sm",
                })}
              >
                {content[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

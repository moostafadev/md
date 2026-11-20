import type { NavKey } from "./types";

export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; href: string }> = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
];

export const NAV_SPRING = {
  type: "spring",
  stiffness: 500,
  damping: 38,
} as const;

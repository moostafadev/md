import type { BreadcrumbItem } from "@/components/custom/breadcrumb";

import { ADMIN_HOME_PATH, ADMIN_NAV, ADMIN_NAV_ITEMS } from "./constants";
import type { AdminNavKey } from "./types";

export function isActiveRoute(pathname: string, href: string) {
  if (href === ADMIN_HOME_PATH) return pathname === href;

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getAdminNavItem(key: AdminNavKey) {
  return ADMIN_NAV[key];
}

export function getActiveNavItem(pathname: string) {
  return ADMIN_NAV_ITEMS.find((item) => isActiveRoute(pathname, item.href));
}

export function getBreadcrumbItems(pathname: string): BreadcrumbItem[] {
  const active = getActiveNavItem(pathname);

  if (!active || active.key === "home") return [];

  return [{ label: active.label }];
}

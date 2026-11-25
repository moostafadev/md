import type { BreadcrumbItem } from "@/components/custom/breadcrumb";

import { ADMIN_CONTENT } from "../content";
import { ADMIN_HOME_PATH, ADMIN_NAV, ADMIN_NAV_ITEMS } from "./constants";
import type { AdminNavKey } from "./types";

const SUBPAGE_LABELS: Record<string, string> = {
  new: ADMIN_CONTENT.shell.breadcrumb.create,
  edit: ADMIN_CONTENT.shell.breadcrumb.edit,
  categories: ADMIN_CONTENT.shell.breadcrumb.categories,
  tags: ADMIN_CONTENT.shell.breadcrumb.tags,
};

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

  const lastSegment = pathname.split("/").filter(Boolean).at(-1) ?? "";
  const subpageLabel = SUBPAGE_LABELS[lastSegment];

  if (!subpageLabel) return [{ label: active.label }];

  return [{ label: active.label, href: active.href }, { label: subpageLabel }];
}

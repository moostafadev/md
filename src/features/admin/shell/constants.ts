import {
  Briefcase,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Newspaper,
  Package,
  Settings,
} from "lucide-react";

import type { AdminNavItem, AdminNavKey } from "./types";

export const ADMIN_HOME_PATH = "/admin";

export const ADMIN_NAV: Record<AdminNavKey, AdminNavItem> = {
  home: {
    key: "home",
    label: "الرئيسية",
    href: ADMIN_HOME_PATH,
    description: "نظرة عامة على لوحة التحكم.",
    Icon: LayoutDashboard,
  },
  services: {
    key: "services",
    label: "الخدمات",
    href: "/admin/services",
    description: "إدارة الخدمات المعروضة في الموقع.",
    Icon: Briefcase,
  },
  products: {
    key: "products",
    label: "المنتجات",
    href: "/admin/products",
    description: "إدارة المنتجات والأنظمة الجاهزة.",
    Icon: Package,
  },
  projects: {
    key: "projects",
    label: "الأعمال",
    href: "/admin/projects",
    description: "إدارة المشاريع وأعمال المعرض.",
    Icon: FolderKanban,
  },
  blog: {
    key: "blog",
    label: "المدونة",
    href: "/admin/blog",
    description: "إدارة مقالات المدونة ومحتواها.",
    Icon: Newspaper,
  },
  tickets: {
    key: "tickets",
    label: "التذاكر",
    href: "/admin/tickets",
    description: "طلبات التواصل من العملاء والشركات.",
    Icon: Inbox,
  },
  settings: {
    key: "settings",
    label: "الإعدادات",
    href: "/admin/settings",
    description: "إعدادات الموقع ولوحة التحكم.",
    Icon: Settings,
  },
};

export const ADMIN_NAV_ITEMS: AdminNavItem[] = Object.values(ADMIN_NAV);

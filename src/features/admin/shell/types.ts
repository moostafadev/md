import type { LucideIcon } from "lucide-react";

export type AdminNavKey =
  | "home"
  | "services"
  | "products"
  | "projects"
  | "blog"
  | "tickets"
  | "settings";

export type AdminNavItem = {
  key: AdminNavKey;
  label: string;
  href: string;
  description: string;
  Icon: LucideIcon;
};

export type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export type AdminHeaderProps = {
  onMenuClick: () => void;
};

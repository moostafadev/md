import type { ComponentType, ReactNode } from "react";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
}

export interface BreadcrumbLinkProps {
  href: string;
  className?: string;
  children?: ReactNode;
  "aria-label"?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  homeHref?: string;
  homeLabel?: string;
  linkComponent?: ComponentType<BreadcrumbLinkProps>;
}

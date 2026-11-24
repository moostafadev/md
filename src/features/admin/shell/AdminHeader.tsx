"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import { Breadcrumb } from "@/components/custom/breadcrumb";
import { Button } from "@/components/custom/button";
import { ThemeToggle } from "@/shared/theme/components";

import { ADMIN_CONTENT } from "../content";
import { ADMIN_HOME_PATH } from "./constants";
import { getBreadcrumbItems } from "./lib";
import type { AdminHeaderProps } from "./types";

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const pathname = usePathname();
  const items = getBreadcrumbItems(pathname);

  return (
    <header className="card-shadow hover:border-edge sticky top-3 z-30 w-full min-w-0 bg-card md:top-4">
      <div className="flex min-h-14 min-w-0 items-center justify-between gap-3 p-3 md:min-h-16 md:p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onMenuClick}
            aria-label={ADMIN_CONTENT.shell.openMenu}
            aria-controls="admin-sidebar"
            className="lg:hidden"
          >
            <Menu aria-hidden="true" />
          </Button>

          <Breadcrumb
            items={items}
            homeHref={ADMIN_HOME_PATH}
            homeLabel={ADMIN_CONTENT.shell.homeLink}
            linkComponent={Link}
            className="min-w-0 flex-1"
          />
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
}

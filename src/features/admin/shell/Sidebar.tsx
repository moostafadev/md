"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { Button } from "@/components/custom/button";
import { Logo } from "@/components/custom/logo";

import { ADMIN_CONTENT } from "../content";
import { ADMIN_HOME_PATH, ADMIN_NAV_ITEMS } from "./constants";
import { isActiveRoute } from "./lib";
import { SidebarFooter } from "./SidebarFooter";
import type { SidebarProps } from "./types";

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const content = ADMIN_CONTENT.shell;

  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label={content.sidebarLabel}
        className={`card-shadow hover:border-edge sidebar-transition fixed inset-y-3 inset-s-3 z-50 flex w-72 max-w-[calc(100vw-1.5rem)] flex-col gap-3 bg-card p-3 text-card-foreground md:inset-y-4 md:inset-s-4 md:gap-4 md:p-4 lg:visible lg:sticky lg:inset-y-auto lg:inset-s-auto lg:top-4 lg:z-30 lg:h-[calc(100vh-2rem)] lg:w-full lg:max-w-none lg:translate-x-0 ${
          open
            ? "visible translate-x-0"
            : "invisible translate-x-[calc(100%+1.5rem)]"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href={ADMIN_HOME_PATH}
            aria-label={content.homeLink}
            onClick={onClose}
            className="inline-flex"
          >
            <Logo size="lg" accent="primary" />
          </Link>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label={content.closeMenu}
            className="lg:hidden"
          >
            <X aria-hidden="true" />
          </Button>
        </div>

        <nav
          aria-label={content.sidebarLabel}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
        >
          <ul className="flex flex-col gap-3 p-1.5">
            {ADMIN_NAV_ITEMS.map(({ key, href, label, Icon }) => {
              const active = isActiveRoute(pathname, href);

              return (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`card-shadow flex w-full min-w-0 items-center gap-3 px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <SidebarFooter />
      </aside>
    </>
  );
}

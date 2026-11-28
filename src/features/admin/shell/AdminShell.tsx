"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AdminHeader } from "./AdminHeader";
import { Sidebar } from "./Sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const openMenu = useCallback(() => setOpen(true), []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip p-3 md:p-4 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start lg:gap-4">
      <Sidebar open={open} onClose={close} />

      <div className="flex min-h-[calc(100vh-1.5rem)] w-full min-w-0 flex-col gap-3 md:min-h-[calc(100vh-2rem)] md:gap-4">
        <AdminHeader onMenuClick={openMenu} />

        <div className="flex min-w-0 flex-1 flex-col gap-3 md:gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}

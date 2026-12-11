"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { PAGE_VIEW_ENDPOINT } from "@/shared/analytics/constants";

export function PageViewTracker() {
  const pathname = usePathname();
  const isFirstView = useRef(true);

  useEffect(() => {
    if (!pathname) return;

    const referrer = isFirstView.current ? document.referrer : "";

    isFirstView.current = false;

    void fetch(PAGE_VIEW_ENDPOINT, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, referrer }),
    }).catch(() => undefined);
  }, [pathname]);

  return null;
}

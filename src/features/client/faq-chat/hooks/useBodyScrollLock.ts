"use client";

import { useEffect } from "react";

import { FAQ_CHAT_MOBILE_QUERY } from "../constants";

export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (!active || !window.matchMedia(FAQ_CHAT_MOBILE_QUERY).matches) return;

    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);
}

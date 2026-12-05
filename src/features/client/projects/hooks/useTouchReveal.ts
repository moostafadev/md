"use client";

import { useEffect, useState } from "react";
import type { RefObject } from "react";
import { useInView } from "motion/react";

export function useTouchReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const isFullyInView = useInView(ref, {
    once: true,
    amount: 1,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none) and (pointer: coarse)");

    const updateDevice = () => {
      setIsTouchDevice(mediaQuery.matches);
    };

    updateDevice();
    mediaQuery.addEventListener("change", updateDevice);

    return () => {
      mediaQuery.removeEventListener("change", updateDevice);
    };
  }, []);

  return isTouchDevice && isFullyInView;
}

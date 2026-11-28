"use client";

import { useEffect, useRef } from "react";

const NAV_HEIGHT_VAR = "--mobile-nav-height";

export function useNavHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const root = document.documentElement;

    const update = () => {
      root.style.setProperty(
        NAV_HEIGHT_VAR,
        `${element.getBoundingClientRect().height}px`,
      );
    };

    update();

    const observer = new ResizeObserver(update);

    observer.observe(element);

    return () => {
      observer.disconnect();
      root.style.removeProperty(NAV_HEIGHT_VAR);
    };
  }, []);

  return ref;
}

"use client";

import { useEffect, useState } from "react";

import { DEFAULT_POSTER_THEME_COLOR } from "@/shared/blog/poster";

export function usePrimaryColor() {
  const [color, setColor] = useState(DEFAULT_POSTER_THEME_COLOR);

  useEffect(() => {
    const update = () => {
      const value = window
        .getComputedStyle(document.body)
        .getPropertyValue("--primary")
        .trim();

      setColor(value || DEFAULT_POSTER_THEME_COLOR);
    };

    update();

    const observer = new MutationObserver(update);
    const options = { attributes: true, attributeFilter: ["class"] };

    observer.observe(document.documentElement, options);
    observer.observe(document.body, options);

    return () => observer.disconnect();
  }, []);

  return color;
}

"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion, useSpring } from "motion/react";

import { NAV_INDICATOR_SPRING } from "../motion";

export function useNavIndicator(
  listRef: RefObject<HTMLDivElement | null>,
  active: string,
) {
  const x = useSpring(0, NAV_INDICATOR_SPRING);
  const width = useSpring(0, NAV_INDICATOR_SPRING);
  const reduceMotion = useReducedMotion();
  const placed = useRef(false);

  useEffect(() => {
    const list = listRef.current;

    if (!list) return;

    const place = (instant: boolean) => {
      const button = list.querySelector<HTMLElement>('[aria-current="true"]');

      if (!button) return;

      if (instant || !placed.current || reduceMotion) {
        x.jump(button.offsetLeft);
        width.jump(button.offsetWidth);
      } else {
        x.set(button.offsetLeft);
        width.set(button.offsetWidth);
      }

      placed.current = true;
    };

    place(false);

    const observer = new ResizeObserver(() => place(true));

    observer.observe(list);
    list
      .querySelectorAll("button")
      .forEach((button) => observer.observe(button));

    return () => observer.disconnect();
  }, [active, listRef, reduceMotion, width, x]);

  return { x, width };
}

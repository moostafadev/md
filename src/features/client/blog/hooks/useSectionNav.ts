"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  SCROLL_IDLE_FRAMES,
  SCROLL_MAX_FRAMES,
  SECTION_GAP_PX,
} from "../constants";
import type { SectionNavItem } from "../types";

export function useSectionNav(items: SectionNavItem[]) {
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const locked = useRef(false);
  const settleFrame = useRef(0);

  const getOffset = useCallback(() => {
    const nav = navRef.current;

    if (!nav) return SECTION_GAP_PX;

    const top = parseFloat(getComputedStyle(nav).top);

    return (Number.isFinite(top) ? top : 0) + nav.offsetHeight + SECTION_GAP_PX;
  }, []);

  const getTargetTop = useCallback(
    (element: HTMLElement) =>
      Math.max(
        0,
        window.scrollY + element.getBoundingClientRect().top - getOffset(),
      ),
    [getOffset],
  );

  const sync = useCallback(() => {
    const nav = navRef.current;

    if (!nav || nav.offsetHeight === 0) return;

    const line = getOffset() + 1;
    const root = document.documentElement;

    const atBottom =
      window.scrollY > 0 &&
      window.innerHeight + window.scrollY >= root.scrollHeight - 2;

    let current = items[0]?.id ?? "";

    for (const item of items) {
      const element = document.getElementById(item.id);

      if (element && element.getBoundingClientRect().top <= line) {
        current = item.id;
      }
    }

    setActive(
      atBottom && items.length > 0 ? items[items.length - 1].id : current,
    );
  }, [getOffset, items]);

  const settle = useCallback(
    (id: string) => {
      let last = window.scrollY;
      let idle = 0;
      let frames = 0;

      const tick = () => {
        const current = window.scrollY;

        frames += 1;
        idle = Math.abs(current - last) < 1 ? idle + 1 : 0;
        last = current;

        if (idle < SCROLL_IDLE_FRAMES && frames < SCROLL_MAX_FRAMES) {
          settleFrame.current = requestAnimationFrame(tick);

          return;
        }

        const element = document.getElementById(id);

        if (element) {
          const target = getTargetTop(element);

          if (Math.abs(target - window.scrollY) > 2) {
            window.scrollTo({ top: target, behavior: "instant" });
          }
        }

        locked.current = false;
        sync();
      };

      settleFrame.current = requestAnimationFrame(tick);
    },
    [getTargetTop, sync],
  );

  const select = useCallback(
    (id: string) => {
      const element = document.getElementById(id);

      if (!element) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      cancelAnimationFrame(settleFrame.current);
      locked.current = true;
      setActive(id);

      window.scrollTo({
        top: getTargetTop(element),
        behavior: reduceMotion ? "instant" : "smooth",
      });

      settle(id);
    },
    [getTargetTop, settle],
  );

  useEffect(() => {
    let frame = 0;

    const schedule = () => {
      if (locked.current || frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    };

    const abort = () => {
      cancelAnimationFrame(settleFrame.current);
      locked.current = false;
    };

    schedule();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", abort, { passive: true });
    window.addEventListener("touchstart", abort, { passive: true });
    window.addEventListener("keydown", abort);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(settleFrame.current);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", abort);
      window.removeEventListener("touchstart", abort);
      window.removeEventListener("keydown", abort);
    };
  }, [sync]);

  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLElement>('[aria-current="true"]');

    if (!list || !button) return;

    const listRect = list.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const delta =
      buttonRect.left +
      buttonRect.width / 2 -
      (listRect.left + listRect.width / 2);

    list.scrollBy({ left: delta, behavior: "smooth" });
  }, [active]);

  return { active, navRef, listRef, select };
}

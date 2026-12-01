"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollProgress(showAfter: number) {
  const barRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

      barRef.current?.style.setProperty("--progress", String(progress));
      setVisible(window.scrollY > showAfter);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [showAfter]);

  return { barRef, visible };
}

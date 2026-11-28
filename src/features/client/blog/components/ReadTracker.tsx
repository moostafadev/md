"use client";

import { useEffect } from "react";

import {
  READ_MAX_SECONDS,
  READ_MIN_SECONDS,
  READ_TRACK_ENDPOINT,
} from "@/shared/blog/read-tracking";

import type { ReadTrackerProps } from "../types";

export function ReadTracker({ postId }: ReadTrackerProps) {
  useEffect(() => {
    let activeMs = 0;
    let reported = 0;
    let resumedAt: number | null =
      document.visibilityState === "visible" ? Date.now() : null;

    const pause = () => {
      if (resumedAt === null) return;

      activeMs += Date.now() - resumedAt;
      resumedAt = null;
    };

    const resume = () => {
      if (resumedAt === null) resumedAt = Date.now();
    };

    const report = () => {
      pause();

      const total = Math.min(Math.floor(activeMs / 1000), READ_MAX_SECONDS);
      const seconds = total - reported;

      if (seconds < READ_MIN_SECONDS) return;

      reported = total;

      void fetch(READ_TRACK_ENDPOINT, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, seconds }),
      }).catch(() => undefined);
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        report();

        return;
      }

      resume();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", report);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", report);
      report();
    };
  }, [postId]);

  return null;
}

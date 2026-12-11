"use client";

import { useEffect, useState } from "react";
import { Radio } from "lucide-react";

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { ONLINE_ENDPOINT, ONLINE_POLL_MS } from "../constants";
import { HOME_CONTENT } from "../content";
import { formatNumber } from "../lib";
import type { OnlineStatCardProps } from "../types";

type OnlineResponse = { online?: unknown };

export function OnlineStatCard({ initial }: OnlineStatCardProps) {
  const content = HOME_CONTENT.stats;
  const [online, setOnline] = useState(initial);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let controller: AbortController | undefined;

    const refresh = async () => {
      controller?.abort();

      const current = new AbortController();

      controller = current;

      try {
        const response = await fetch(ONLINE_ENDPOINT, {
          cache: "no-store",
          signal: current.signal,
        });

        if (!response.ok) throw new Error(String(response.status));

        const data = (await response.json()) as OnlineResponse;

        if (typeof data.online !== "number") throw new Error("invalid");

        setOnline(data.online);
        setFailed(false);
      } catch {
        if (!current.signal.aborted) setFailed(true);
      }
    };

    const stop = () => {
      if (timer !== undefined) clearInterval(timer);

      timer = undefined;
      controller?.abort();
    };

    const start = () => {
      stop();
      timer = setInterval(() => void refresh(), ONLINE_POLL_MS);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();

        return;
      }

      start();
      void refresh();
    };

    if (!document.hidden) start();

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      stop();
    };
  }, []);

  return (
    <Card className="flex min-w-0 flex-col gap-2 p-3 md:p-4">
      <div className="flex items-center justify-between gap-2">
        <dt className="min-w-0 truncate text-xs text-muted-foreground sm:text-sm">
          {content.online}
        </dt>
        <span className="flex size-8 shrink-0 items-center justify-center border-2 border-edge bg-accent text-primary sm:size-9">
          <Radio aria-hidden="true" className="size-4" />
        </span>
      </div>

      <dd className="text-2xl font-bold tabular-nums sm:text-3xl">
        {formatNumber(online)}
      </dd>

      <dd className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground sm:gap-2 sm:text-xs">
        <Tag size="xs" color={failed ? "WARNING" : "SUCCESS"}>
          <span
            aria-hidden="true"
            className={`size-1.5 bg-current ${failed ? "" : "animate-pulse"}`}
          />
          {content.onlineLive}
        </Tag>
        <span>{failed ? content.onlineFailed : content.onlineHint}</span>
      </dd>
    </Card>
  );
}

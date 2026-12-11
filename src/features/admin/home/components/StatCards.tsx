import { Activity, Eye, Radio, Users } from "lucide-react";

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { CHANGE_COLORS } from "../constants";
import { HOME_CONTENT } from "../content";
import { formatDecimal, formatNumber, getChange } from "../lib";
import type { StatCardsProps } from "../types";

export function StatCards({ totals }: StatCardsProps) {
  const content = HOME_CONTENT.stats;
  const pagesPerSession =
    totals.sessions > 0 ? totals.views / totals.sessions : 0;

  const items = [
    {
      key: "views",
      label: content.views,
      value: totals.views,
      Icon: Eye,
      change: getChange(totals.views, totals.previousViews),
      hint: content.vsPrevious,
    },
    {
      key: "visitors",
      label: content.visitors,
      value: totals.visitors,
      Icon: Users,
      change: getChange(totals.visitors, totals.previousVisitors),
      hint: content.vsPrevious,
    },
    {
      key: "sessions",
      label: content.sessions,
      value: totals.sessions,
      Icon: Activity,
      change: null,
      hint: `${formatDecimal(pagesPerSession)} ${content.pagesPerSession}`,
    },
    {
      key: "online",
      label: content.online,
      value: totals.online,
      Icon: Radio,
      change: null,
      hint: content.onlineHint,
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
      {items.map(({ key, label, value, Icon, change, hint }) => (
        <Card key={key} className="flex min-w-0 flex-col gap-2 p-3 md:p-4">
          <div className="flex items-center justify-between gap-2">
            <dt className="min-w-0 truncate text-xs text-muted-foreground sm:text-sm">
              {label}
            </dt>
            <span className="flex size-8 shrink-0 items-center justify-center border-2 border-edge bg-accent text-primary sm:size-9">
              <Icon aria-hidden="true" className="size-4" />
            </span>
          </div>

          <dd className="text-2xl font-bold tabular-nums sm:text-3xl">
            {formatNumber(value)}
          </dd>

          <dd className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground sm:gap-2 sm:text-xs">
            {change ? (
              <Tag size="xs" color={CHANGE_COLORS[change.tone]}>
                {change.label}
              </Tag>
            ) : null}
            <span>{hint}</span>
          </dd>
        </Card>
      ))}
    </dl>
  );
}

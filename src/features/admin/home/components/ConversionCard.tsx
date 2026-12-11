import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { CHANGE_COLORS } from "../constants";
import { HOME_CONTENT } from "../content";
import { formatNumber, formatRate, getChange, getConversionRate } from "../lib";
import type { ConversionCardProps } from "../types";

export function ConversionCard({
  tickets,
  visitors,
  previousVisitors,
}: ConversionCardProps) {
  const content = HOME_CONTENT.tickets.conversion;
  const units = HOME_CONTENT.units;
  const stats = HOME_CONTENT.stats;

  const rate = getConversionRate(tickets.total, visitors);
  const previousRate = getConversionRate(
    tickets.previousTotal,
    previousVisitors,
  );
  const change = getChange(rate, previousRate);

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-base font-semibold sm:text-lg">{content.title}</h2>
        <p className="text-sm text-muted-foreground">{content.description}</p>
      </header>

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-3xl font-bold tabular-nums">
          {formatRate(rate)}
        </span>

        <Tag size="xs" color={CHANGE_COLORS[change.tone]}>
          {change.label}
        </Tag>
      </div>

      <p className="text-sm text-muted-foreground">
        {formatNumber(tickets.total)} {units.tickets} {content.of}{" "}
        {formatNumber(visitors)} {units.visitors}
      </p>

      <p className="text-xs text-muted-foreground">{stats.vsPrevious}</p>
    </Card>
  );
}

import { Card } from "@/components/custom/card";

import { FAQS_CONTENT } from "../content";
import { formatNumber, getFaqStats } from "../lib";
import type { FaqsStatsProps } from "../types";

export function FaqsStats({ faqs }: FaqsStatsProps) {
  const content = FAQS_CONTENT.stats;
  const stats = getFaqStats(faqs);

  const items = [
    { label: content.total, value: formatNumber(stats.total) },
    { label: content.active, value: formatNumber(stats.active) },
    { label: content.clicks, value: formatNumber(stats.clicks) },
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-4">
      {items.map(({ label, value }) => (
        <Card key={label} className="flex flex-col gap-1 p-3 md:p-4">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-2xl font-bold">{value}</dd>
        </Card>
      ))}

      <Card className="flex flex-col gap-1 p-3 md:p-4">
        <dt className="text-sm text-muted-foreground">{content.top}</dt>
        <dd className="line-clamp-2 wrap-break-word text-base font-semibold leading-7">
          {stats.top ?? content.noTop}
        </dd>
      </Card>
    </dl>
  );
}

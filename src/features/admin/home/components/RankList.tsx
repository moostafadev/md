import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { HOME_CONTENT } from "../content";
import { formatNumber } from "../lib";
import type { RankListProps } from "../types";

export function RankList({ title, items, emptyText, unit }: RankListProps) {
  const units = HOME_CONTENT.units;
  const valueUnit = unit ?? units.views;
  const max = Math.max(1, ...items.map((item) => item.views));

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <h2 className="text-base font-semibold sm:text-lg">{title}</h2>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <ol className="flex min-w-0 flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.key || "unknown"}
              className="flex min-w-0 flex-col gap-1.5"
              title={`${item.label} — ${formatNumber(item.views)} ${valueUnit} · ${formatNumber(item.visitors)} ${units.visitors}`}
            >
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  {item.icon ? (
                    <span aria-hidden="true" className="shrink-0 text-base">
                      {item.icon}
                    </span>
                  ) : null}

                  <span className="truncate font-medium">{item.label}</span>

                  {item.hint ? (
                    <span className="hidden shrink-0 sm:inline-flex">
                      <Tag size="xs">{item.hint}</Tag>
                    </span>
                  ) : null}
                </span>

                <span className="shrink-0 tabular-nums text-muted-foreground">
                  {formatNumber(item.views)}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="block h-1.5 w-full bg-secondary"
              >
                <span
                  className="block h-full bg-primary"
                  style={{ width: `${(item.views / max) * 100}%` }}
                />
              </span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

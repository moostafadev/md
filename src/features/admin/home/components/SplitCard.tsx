import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { SPLIT_TONE_CLASSES } from "../constants";
import { formatNumber, formatShare } from "../lib";
import type { SplitCardProps } from "../types";

export function SplitCard({
  title,
  description,
  segments,
  unit,
  emptyText,
}: SplitCardProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-base font-semibold sm:text-lg">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </header>

      {total === 0 ? (
        <p className="text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="flex h-3 w-full overflow-hidden border-2 border-edge bg-secondary"
          >
            {segments.map((segment) =>
              segment.value > 0 ? (
                <span
                  key={segment.key}
                  className={`block h-full ${SPLIT_TONE_CLASSES[segment.tone]}`}
                  style={{ width: `${(segment.value / total) * 100}%` }}
                />
              ) : null,
            )}
          </div>

          <dl className="grid gap-2 sm:grid-cols-2">
            {segments.map((segment) => (
              <div
                key={segment.key}
                className="flex min-w-0 flex-col gap-1 border-2 border-border p-2.5"
              >
                <dt className="flex min-w-0 items-center gap-2 text-sm">
                  <span
                    aria-hidden="true"
                    className={`size-3 shrink-0 ${SPLIT_TONE_CLASSES[segment.tone]}`}
                  />
                  <span className="truncate font-medium">{segment.label}</span>
                  {segment.hint ? (
                    <Tag size="xs" className="shrink-0">
                      {segment.hint}
                    </Tag>
                  ) : null}
                </dt>

                <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-2xl font-bold tabular-nums">
                    {formatShare(segment.value / total)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatNumber(segment.value)} {unit}
                    {segment.detail ? ` · ${segment.detail}` : ""}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </Card>
  );
}

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { CHANGE_COLORS } from "../constants";
import { HOME_CONTENT } from "../content";
import { formatBucketLabel, formatNumber, getChange } from "../lib";
import type { ViewsChartProps } from "../types";

const LABEL_COUNT = 6;

export function ViewsChart({ points, hourly }: ViewsChartProps) {
  const content = HOME_CONTENT.chart;
  const units = HOME_CONTENT.units;
  const max = Math.max(
    1,
    ...points.flatMap((point) => [point.views, point.previousViews]),
  );
  const peak = Math.max(0, ...points.map((point) => point.views));
  const total = points.reduce((sum, point) => sum + point.views, 0);
  const previousTotal = points.reduce(
    (sum, point) => sum + point.previousViews,
    0,
  );
  const change = getChange(total, previousTotal);
  const labelEvery = Math.max(1, Math.ceil(points.length / LABEL_COUNT));

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold sm:text-xl">{content.title}</h2>

        <div className="flex flex-wrap items-center gap-2">
          <Tag size="sm">{hourly ? content.hourly : content.daily}</Tag>
          <Tag size="sm" color="MAIN">
            {content.peak}: {formatNumber(peak)}
          </Tag>
          <Tag size="sm" color={CHANGE_COLORS[change.tone]}>
            {change.label}
          </Tag>
        </div>
      </header>

      {total === 0 && previousTotal === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          {content.empty}
        </p>
      ) : (
        <div className="flex min-w-0 flex-col gap-2">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-3 bg-primary/70" />
              {content.current}:{" "}
              <span className="font-semibold text-foreground tabular-nums">
                {formatNumber(total)}
              </span>
            </li>
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-4 border-t-2 border-dashed border-foreground/60"
              />
              {content.previous}:{" "}
              <span className="font-semibold text-foreground tabular-nums">
                {formatNumber(previousTotal)}
              </span>
            </li>
          </ul>

          <ol
            aria-label={content.title}
            className="flex h-40 items-end gap-px border-b-2 border-edge sm:h-52 sm:gap-0.5 lg:h-64 lg:gap-1"
          >
            {points.map((point) => {
              const label = formatBucketLabel(point.key, hourly);
              const height = (point.views / max) * 100;
              const previousHeight = (point.previousViews / max) * 100;
              const previousPart = point.previousKey
                ? ` — ${content.previous} (${formatBucketLabel(point.previousKey, hourly)}): ${formatNumber(point.previousViews)} ${units.views}`
                : "";
              const description = `${label}: ${formatNumber(point.views)} ${units.views} · ${formatNumber(point.visitors)} ${units.visitors}${previousPart}`;

              return (
                <li
                  key={point.key}
                  title={description}
                  className="group relative flex h-full min-w-0 flex-1 items-end"
                >
                  <span
                    aria-hidden="true"
                    className="block w-full bg-primary/70 transition-colors group-hover:bg-primary"
                    style={{
                      height: `${point.views > 0 ? Math.max(height, 2) : 0}%`,
                    }}
                  />
                  {point.previousViews > 0 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-foreground/60"
                      style={{ bottom: `${previousHeight}%` }}
                    />
                  ) : null}
                  <span className="sr-only">{description}</span>
                </li>
              );
            })}
          </ol>

          <div aria-hidden="true" className="flex gap-px sm:gap-0.5 lg:gap-1">
            {points.map((point, index) => {
              const showOnMobile = index % (labelEvery * 2) === 0;

              return (
                <span
                  key={point.key}
                  className={`min-w-0 flex-1 overflow-visible text-center text-[10px] whitespace-nowrap text-muted-foreground md:text-xs ${
                    showOnMobile ? "" : "max-sm:invisible"
                  }`}
                >
                  {index % labelEvery === 0
                    ? formatBucketLabel(point.key, hourly)
                    : ""}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import {
  HEATMAP_DAY_ORDER,
  HEATMAP_HOUR_LABEL_STEP,
  HEATMAP_HOUR_LIST,
  HEATMAP_LEGEND_STEPS,
} from "../constants";
import { HOME_CONTENT } from "../content";
import {
  formatHour,
  formatNumber,
  getHeatColor,
  getPeakCell,
  getWeekdayLabel,
  padHour,
} from "../lib";
import type { TrafficHeatmapProps } from "../types";

export function TrafficHeatmap({ heatmap }: TrafficHeatmapProps) {
  const content = HOME_CONTENT.heatmap;
  const units = HOME_CONTENT.units;
  const max = Math.max(1, ...heatmap.flat());
  const peak = getPeakCell(heatmap);

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-lg font-semibold sm:text-xl">{content.title}</h2>
          <p className="text-sm text-muted-foreground">{content.description}</p>
        </div>

        {peak ? (
          <Tag size="sm" color="MAIN">
            {content.best}: {getWeekdayLabel(peak.day)} ·{" "}
            {formatHour(peak.hour)}
          </Tag>
        ) : null}
      </header>

      {!peak ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          {content.empty}
        </p>
      ) : (
        <>
          <div className="min-w-0 overflow-x-auto">
            <table className="w-full min-w-[40rem] table-fixed border-separate border-spacing-0.5 text-[10px] md:text-xs">
              <caption className="sr-only">{content.title}</caption>

              <thead>
                <tr>
                  <th scope="col" className="w-16 sm:w-20">
                    <span className="sr-only">{content.day}</span>
                  </th>
                  {HEATMAP_HOUR_LIST.map((hour) => (
                    <th
                      key={hour}
                      scope="col"
                      className="font-normal text-muted-foreground tabular-nums"
                    >
                      {hour % HEATMAP_HOUR_LABEL_STEP === 0 ? (
                        padHour(hour)
                      ) : (
                        <span className="sr-only">{padHour(hour)}</span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {HEATMAP_DAY_ORDER.map((day) => {
                  const label = getWeekdayLabel(day);

                  return (
                    <tr key={day}>
                      <th
                        scope="row"
                        className="truncate pe-1 text-start font-medium"
                      >
                        {label}
                      </th>

                      {HEATMAP_HOUR_LIST.map((hour) => {
                        const views = heatmap[day]?.[hour] ?? 0;

                        return (
                          <td
                            key={hour}
                            title={`${label} ${formatHour(hour)}: ${formatNumber(views)} ${units.views}`}
                            className="h-5 p-0 sm:h-6"
                            style={{
                              backgroundColor: getHeatColor(views, max),
                            }}
                          >
                            <span className="sr-only">
                              {formatNumber(views)}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            <span>{content.less}</span>
            {HEATMAP_LEGEND_STEPS.map((step) => (
              <span
                key={step}
                aria-hidden="true"
                className="size-3 border border-border"
                style={{ backgroundColor: getHeatColor(step, 100) }}
              />
            ))}
            <span>{content.more}</span>
          </div>
        </>
      )}
    </Card>
  );
}

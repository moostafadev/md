import Link from "next/link";
import { X } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { DEVICE_ICONS, JOURNEY_ANCHOR } from "../constants";
import { HOME_CONTENT } from "../content";
import {
  formatDateTime,
  formatNumber,
  formatRelative,
  getCountryFlag,
  getCountryName,
  getDeviceLabel,
  getHomeHref,
  getLocaleLabel,
  getPageInfo,
} from "../lib";
import type { VisitorJourneyProps } from "../types";

export function VisitorJourney({ journey, range }: VisitorJourneyProps) {
  const content = HOME_CONTENT.journey;
  const latest = journey?.views[0];

  return (
    <Card
      as="section"
      id={JOURNEY_ANCHOR}
      className="flex min-w-0 scroll-mt-24 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-lg font-semibold sm:text-xl">{content.title}</h2>
          {journey ? (
            <p className="text-xs text-muted-foreground">
              {content.visitor}:{" "}
              <span dir="ltr" className="font-mono">
                {journey.visitorId.slice(0, 8)}
              </span>
            </p>
          ) : null}
        </div>

        <Link
          href={getHomeHref(range)}
          className={getButtonClassName({
            color: "NEUTRAL",
            variant: "outline",
            size: "sm",
          })}
        >
          <X aria-hidden="true" className="size-4" />
          {content.close}
        </Link>
      </header>

      {!journey || !latest ? (
        <p className="text-sm text-muted-foreground">{content.notFound}</p>
      ) : (
        <>
          <dl className="grid gap-2 text-sm sm:grid-cols-2 xl:grid-cols-4">
            <div className="flex min-w-0 flex-col gap-0.5 border-2 border-border p-2.5">
              <dt className="text-xs text-muted-foreground">{content.total}</dt>
              <dd className="font-semibold tabular-nums">
                {formatNumber(journey.total)}
              </dd>
            </div>

            <div className="flex min-w-0 flex-col gap-0.5 border-2 border-border p-2.5">
              <dt className="text-xs text-muted-foreground">
                {content.firstSeen}
              </dt>
              <dd className="font-semibold break-words">
                {formatDateTime(journey.firstSeen)}
              </dd>
            </div>

            <div className="flex min-w-0 flex-col gap-0.5 border-2 border-border p-2.5">
              <dt className="text-xs text-muted-foreground">
                {content.location}
              </dt>
              <dd className="font-semibold break-words">
                {getCountryFlag(latest.country)}{" "}
                {getCountryName(latest.country)}
                {latest.city ? ` · ${latest.city}` : ""}
              </dd>
            </div>

            <div className="flex min-w-0 flex-col gap-0.5 border-2 border-border p-2.5">
              <dt className="text-xs text-muted-foreground">
                {content.device}
              </dt>
              <dd className="font-semibold break-words">
                {[getDeviceLabel(latest.device), latest.browser, latest.os]
                  .filter(Boolean)
                  .join(" · ")}
              </dd>
            </div>
          </dl>

          <ol className="relative flex min-w-0 flex-col gap-3 border-s-2 border-border ps-4">
            {journey.views.map((view) => {
              const page = getPageInfo(view.path);
              const DeviceIcon = DEVICE_ICONS[view.device];

              return (
                <li
                  key={view.id}
                  className="relative flex min-w-0 flex-col gap-1"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -start-[1.4rem] top-1.5 size-3 border-2 border-edge bg-primary"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium break-words">
                      {page.label}
                    </span>
                    <Tag size="xs">{getLocaleLabel(page.locale)}</Tag>
                    {view.referrer ? (
                      <Tag size="xs" color="INFO">
                        {content.from} {view.referrer}
                      </Tag>
                    ) : null}
                  </div>

                  <p className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <time dateTime={view.createdAt}>
                      {formatDateTime(view.createdAt)} ·{" "}
                      {formatRelative(view.createdAt)}
                    </time>
                    <DeviceIcon aria-hidden="true" className="size-3.5" />
                    <span dir="ltr" className="max-w-full truncate font-mono">
                      {view.path}
                    </span>
                  </p>
                </li>
              );
            })}
          </ol>

          {journey.total > journey.views.length ? (
            <p className="text-xs text-muted-foreground">{content.limited}</p>
          ) : null}
        </>
      )}
    </Card>
  );
}

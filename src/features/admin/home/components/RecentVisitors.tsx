import Link from "next/link";
import { Footprints } from "lucide-react";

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
import type { RecentVisitorsProps } from "../types";

export function RecentVisitors({
  visitors,
  range,
  activeId,
}: RecentVisitorsProps) {
  const content = HOME_CONTENT.visitors;
  const units = HOME_CONTENT.units;

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold sm:text-xl">{content.title}</h2>
        <p className="text-sm text-muted-foreground">{content.description}</p>
      </header>

      {visitors.length === 0 ? (
        <p className="text-sm text-muted-foreground">{content.empty}</p>
      ) : (
        <ul className="flex min-w-0 flex-col gap-2">
          {visitors.map((visitor) => {
            const DeviceIcon = DEVICE_ICONS[visitor.device];
            const page = getPageInfo(visitor.lastPath);
            const isActive = visitor.visitorId === activeId;

            return (
              <li
                key={visitor.visitorId}
                className={`flex min-w-0 flex-col gap-3 border-2 p-3 lg:flex-row lg:items-center lg:justify-between ${
                  isActive ? "border-primary bg-accent" : "border-border"
                }`}
              >
                <div className="flex min-w-0 items-start gap-3 lg:items-center">
                  <span aria-hidden="true" className="shrink-0 text-2xl">
                    {getCountryFlag(visitor.country)}
                  </span>

                  <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="font-semibold break-words">
                      {getCountryName(visitor.country)}
                      {visitor.city ? (
                        <span className="font-normal text-muted-foreground">
                          {" "}
                          · {visitor.city}
                        </span>
                      ) : null}
                    </p>

                    <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                      <DeviceIcon aria-hidden="true" className="size-3.5" />
                      {[
                        getDeviceLabel(visitor.device),
                        visitor.browser,
                        visitor.os,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>

                    <p className="flex min-w-0 items-center gap-1.5 text-sm">
                      <span className="shrink-0 text-muted-foreground">
                        {content.lastPage}:
                      </span>
                      <span className="truncate">{page.label}</span>
                      <Tag size="xs" className="shrink-0">
                        {getLocaleLabel(page.locale)}
                      </Tag>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end">
                  <Tag size="xs" color="MAIN">
                    {formatNumber(visitor.views)} {units.views}
                  </Tag>
                  <Tag size="xs">
                    {formatNumber(visitor.sessions)} {units.sessions}
                  </Tag>

                  <time
                    dateTime={visitor.lastSeen}
                    title={formatDateTime(visitor.lastSeen)}
                    className="text-xs text-muted-foreground"
                  >
                    {formatRelative(visitor.lastSeen)}
                  </time>

                  <Link
                    href={getHomeHref(range, visitor.visitorId, JOURNEY_ANCHOR)}
                    aria-current={isActive ? "true" : undefined}
                    className={getButtonClassName({
                      color: "MAIN",
                      variant: isActive ? "solid" : "outline",
                      size: "sm",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <Footprints aria-hidden="true" className="size-4" />
                    {content.track}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

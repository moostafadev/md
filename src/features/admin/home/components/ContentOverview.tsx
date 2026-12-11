import Link from "next/link";

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { ADMIN_NAV } from "../../shell/constants";
import { HOME_CONTENT } from "../content";
import { formatNumber } from "../lib";
import type { ContentOverviewProps } from "../types";

export function ContentOverview({ overview }: ContentOverviewProps) {
  const content = HOME_CONTENT.overview;

  const items = [
    {
      nav: ADMIN_NAV.services,
      label: content.services,
      value: overview.services,
    },
    {
      nav: ADMIN_NAV.products,
      label: content.products,
      value: overview.products,
    },
    {
      nav: ADMIN_NAV.projects,
      label: content.projects,
      value: overview.projects,
    },
    { nav: ADMIN_NAV.blog, label: content.posts, value: overview.posts },
    {
      nav: ADMIN_NAV.tickets,
      label: content.newTickets,
      value: overview.newTickets,
      hint: `${content.totalTickets}: ${formatNumber(overview.totalTickets)}`,
      highlight: overview.newTickets > 0,
    },
  ];

  return (
    <section className="flex min-w-0 flex-col gap-3 md:gap-4">
      <h2 className="text-lg font-semibold sm:text-xl">{content.title}</h2>

      <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-3 2xl:grid-cols-5">
        {items.map(({ nav, label, value, hint, highlight }) => (
          <li key={nav.key} className="min-w-0">
            <Link href={nav.href} className="group block h-full">
              <Card className="flex h-full items-center gap-3 p-3 transition-transform group-hover:-translate-y-0.5 md:p-4">
                <span className="flex size-10 shrink-0 items-center justify-center border-2 border-edge bg-accent text-primary sm:size-11">
                  <nav.Icon aria-hidden="true" className="size-5" />
                </span>

                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-2xl font-bold tabular-nums">
                      {formatNumber(value)}
                    </span>
                    {highlight ? (
                      <Tag size="xs" color="WARNING" variant="solid">
                        {nav.label}
                      </Tag>
                    ) : null}
                  </span>
                  <span className="text-sm text-muted-foreground">{label}</span>
                  {hint ? (
                    <span className="text-xs text-muted-foreground">
                      {hint}
                    </span>
                  ) : null}
                </span>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

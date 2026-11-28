import Link from "next/link";

import { getButtonClassName } from "@/components/custom/button";
import {
  TICKET_FILTER_STATUSES,
  TICKET_STATUSES,
} from "@/shared/tickets/constants";

import { TICKETS_CONTENT } from "../content";
import { formatNumber, getTicketsHref } from "../lib";
import type { TicketsFilterProps } from "../types";

export function TicketsFilter({ active, counts }: TicketsFilterProps) {
  const content = TICKETS_CONTENT;

  const total = TICKET_STATUSES.reduce(
    (sum, status) => sum + counts[status],
    0,
  );

  const items = [
    {
      key: "ALL",
      status: null,
      label: content.filter.all,
      count: total,
    },
    ...TICKET_FILTER_STATUSES.map((status) => ({
      key: status,
      status,
      label: content.statuses[status],
      count: counts[status],
    })),
  ];

  return (
    <nav aria-label={content.filter.label} className="w-full min-w-0">
      <ul className="flex flex-wrap gap-2">
        {items.map(({ key, status, label, count }) => {
          const isActive = status === active;

          return (
            <li key={key}>
              <Link
                href={getTicketsHref(status)}
                aria-current={isActive ? "page" : undefined}
                className={getButtonClassName({
                  variant: isActive ? "solid" : "outline",
                  color: isActive ? "MAIN" : "NEUTRAL",
                  size: "sm",
                })}
              >
                {label}
                <span className="tabular-nums opacity-80">
                  ({formatNumber(count)})
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

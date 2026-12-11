import Link from "next/link";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { TicketStatusTag } from "@/features/admin/tickets/components/TicketStatusTag";
import { TicketTypeTag } from "@/features/admin/tickets/components/TicketTypeTag";
import { getFullName } from "@/features/admin/tickets/lib";

import { ADMIN_NAV } from "../../shell/constants";
import { HOME_CONTENT } from "../content";
import { formatDateTime, formatRelative, getTicketSummary } from "../lib";
import type { RecentTicketsProps } from "../types";
import { OpenTicketButton } from "./OpenTicketButton";

export function RecentTickets({ tickets }: RecentTicketsProps) {
  const content = HOME_CONTENT.tickets.recent;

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

        <Link
          href={ADMIN_NAV.tickets.href}
          className={getButtonClassName({
            color: "NEUTRAL",
            variant: "outline",
            size: "sm",
          })}
        >
          {content.all}
        </Link>
      </header>

      {tickets.length === 0 ? (
        <p className="text-sm text-muted-foreground">{content.empty}</p>
      ) : (
        <ul className="flex min-w-0 flex-col gap-2">
          {tickets.map((ticket) => {
            const isNew = ticket.status === "NEW";
            const summary = getTicketSummary(ticket);

            return (
              <li
                key={ticket.id}
                className={`flex min-w-0 flex-col gap-3 border-2 p-3 lg:flex-row lg:items-center lg:justify-between ${
                  isNew ? "border-primary bg-accent" : "border-border"
                }`}
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {isNew ? (
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 bg-primary"
                      />
                    ) : null}

                    <p
                      className={`min-w-0 break-words ${
                        isNew ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {getFullName(ticket)}
                    </p>

                    <TicketTypeTag clientType={ticket.clientType} />
                    <TicketStatusTag status={ticket.status} />
                  </div>

                  {summary ? (
                    <p
                      title={summary}
                      className="truncate text-sm text-muted-foreground"
                    >
                      {summary}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end">
                  <time
                    dateTime={ticket.createdAt}
                    title={formatDateTime(ticket.createdAt)}
                    className="text-xs text-muted-foreground"
                  >
                    {formatRelative(ticket.createdAt)}
                  </time>

                  <OpenTicketButton ticket={ticket} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

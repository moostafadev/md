import { prisma } from "@/server/db/prisma";
import { TICKET_STATUSES } from "@/shared/tickets/constants";

import { TICKETS_PAGE_SIZE } from "./constants";
import { toAdminTicket } from "./mappers";
import type { AdminTicketsPage, TicketCounts, TicketsQuery } from "./types";

async function getTicketCounts(): Promise<TicketCounts> {
  const groups = await prisma.ticket.groupBy({
    by: ["status"],
    _count: { _all: true },
  });

  const counts: TicketCounts = {
    NEW: 0,
    VIEWED: 0,
    CONTACTED: 0,
    CANCELED: 0,
  };

  for (const group of groups) counts[group.status] = group._count._all;

  return counts;
}

export async function getAdminTickets(
  query: TicketsQuery,
): Promise<AdminTicketsPage> {
  const counts = await getTicketCounts();

  const total = query.status
    ? counts[query.status]
    : TICKET_STATUSES.reduce((sum, status) => sum + counts[status], 0);

  const totalPages = Math.max(1, Math.ceil(total / TICKETS_PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), totalPages);

  const records = await prisma.ticket.findMany({
    where: query.status ? { status: query.status } : undefined,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * TICKETS_PAGE_SIZE,
    take: TICKETS_PAGE_SIZE,
  });

  return {
    tickets: records.map(toAdminTicket),
    counts,
    total,
    page,
    totalPages,
  };
}

import { Card } from "@/components/custom/card";
import { Pagination } from "@/components/custom/pagination";
import { PageHeading } from "@/features/client/PageHeading";
import { getAdminTickets } from "@/server/tickets/queries";

import { TicketsFilter } from "./components/TicketsFilter";
import { TicketsTable } from "./components/TicketsTable";
import { TICKETS_CONTENT } from "./content";
import { getTicketsHref, parseTicketsQuery } from "./lib";
import type { TicketsPageProps } from "./types";

export async function TicketsPage({ searchParams }: TicketsPageProps) {
  const content = TICKETS_CONTENT.list;
  const query = parseTicketsQuery(await searchParams);
  const data = await getAdminTickets(query);
  const isFiltered = query.status !== null;

  return (
    <main className="flex w-full min-w-0 flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <TicketsFilter active={query.status} counts={data.counts} />

      {data.tickets.length > 0 ? (
        <>
          <TicketsTable tickets={data.tickets} />

          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            getHref={(page) => getTicketsHref(query.status, page)}
            labels={TICKETS_CONTENT.pagination}
          />
        </>
      ) : (
        <Card className="flex flex-col items-start gap-3 p-3 md:p-4">
          <h2 className="text-xl font-semibold">
            {isFiltered ? content.emptyFilteredTitle : content.emptyTitle}
          </h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {isFiltered
              ? content.emptyFilteredDescription
              : content.emptyDescription}
          </p>
        </Card>
      )}
    </main>
  );
}

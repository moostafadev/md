import { Card } from "@/components/custom/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeadCell,
  TableRow,
} from "@/components/custom/table";

import { TICKETS_CONTENT } from "../content";
import type { TicketsTableProps } from "../types";
import { TicketRow } from "./TicketRow";

const SHRINK = "w-px";

export function TicketsTable({ tickets }: TicketsTableProps) {
  const content = TICKETS_CONTENT.table;

  return (
    <Card className="w-full min-w-0 overflow-hidden p-0">
      <Table
        caption={content.caption}
        tableClassName="min-w-[34rem] md:min-w-0"
      >
        <TableHead>
          <TableRow className="hover:bg-transparent">
            <TableHeadCell>{content.name}</TableHeadCell>
            <TableHeadCell>{content.type}</TableHeadCell>
            <TableHeadCell className="hidden lg:table-cell">
              {content.phone}
            </TableHeadCell>
            <TableHeadCell>{content.status}</TableHeadCell>
            <TableHeadCell className={SHRINK}>{content.contact}</TableHeadCell>
            <TableHeadCell className={SHRINK}>{content.actions}</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {tickets.map((ticket) => (
            <TicketRow key={ticket.id} ticket={ticket} />
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

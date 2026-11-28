"use client";

import type { MouseEvent } from "react";
import { Eye, Trash2 } from "lucide-react";

import { Button } from "@/components/custom/button";
import { TableCell, TableRow } from "@/components/custom/table";
import { useDialog } from "@/providers/dialog";

import { TICKETS_CONTENT } from "../content";
import { getFullName } from "../lib";
import type { TicketRowProps } from "../types";
import { DeleteTicketDialog } from "./DeleteTicketDialog";
import { TicketContactActions } from "./TicketContactActions";
import { TicketStatusTag } from "./TicketStatusTag";
import { TicketTypeTag } from "./TicketTypeTag";
import { ViewTicketDialog } from "./ViewTicketDialog";

const SHRINK = "w-px";

const INTERACTIVE = "a, button";

export function TicketRow({ ticket }: TicketRowProps) {
  const content = TICKETS_CONTENT;
  const { openDialog } = useDialog();
  const isNew = ticket.status === "NEW";

  const handleView = () => {
    openDialog({
      title: content.view.title,
      size: "lg",
      children: <ViewTicketDialog ticket={ticket} />,
    });
  };

  const handleDelete = () => {
    openDialog({
      title: content.delete.title,
      children: (
        <DeleteTicketDialog id={ticket.id} name={getFullName(ticket)} />
      ),
    });
  };

  const handleRowClick = (event: MouseEvent<HTMLTableRowElement>) => {
    if ((event.target as HTMLElement).closest(INTERACTIVE)) return;

    handleView();
  };

  return (
    <TableRow
      onClick={handleRowClick}
      className={`cursor-pointer ${isNew ? "bg-primary/5" : ""}`}
    >
      <TableCell>
        <div className="flex items-center gap-2">
          {isNew && (
            <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
          )}

          <div
            title={getFullName(ticket)}
            className={`flex max-w-40 min-w-0 flex-col leading-5 ${
              isNew ? "font-semibold" : ""
            }`}
          >
            <span className="truncate">{ticket.firstName}</span>
            <span className="truncate text-muted-foreground">
              {ticket.lastName}
            </span>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <TicketTypeTag clientType={ticket.clientType} />
      </TableCell>

      <TableCell className="hidden lg:table-cell">
        <span dir="ltr" className="inline-block tabular-nums">
          +{ticket.whatsapp}
        </span>
      </TableCell>

      <TableCell>
        <TicketStatusTag status={ticket.status} />
      </TableCell>

      <TableCell className={SHRINK}>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <TicketContactActions whatsapp={ticket.whatsapp} />
        </div>
      </TableCell>

      <TableCell className={SHRINK}>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant="soft"
            color="MAIN"
            size="icon"
            title={content.actions.view}
            onClick={handleView}
          >
            <Eye aria-hidden="true" />
            <span className="sr-only">{content.actions.view}</span>
          </Button>

          <Button
            variant="soft"
            color="DANGER"
            size="icon"
            title={content.actions.delete}
            onClick={handleDelete}
          >
            <Trash2 aria-hidden="true" />
            <span className="sr-only">{content.actions.delete}</span>
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

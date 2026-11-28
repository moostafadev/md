"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import { Button } from "@/components/custom/button";
import { useDialog } from "@/providers/dialog";
import { useToast } from "@/providers/toast";
import type {
  ManageableTicketStatusValue,
  TicketStatusValue,
} from "@/shared/tickets/constants";

import { markTicketViewedAction, setTicketStatusAction } from "../actions";
import { TICKETS_CONTENT } from "../content";
import { getFullName } from "../lib";
import type { ViewTicketDialogProps } from "../types";
import { TicketContactActions } from "./TicketContactActions";
import { TicketDetails } from "./TicketDetails";
import { TicketStatusPicker } from "./TicketStatusPicker";
import { TicketStatusTag } from "./TicketStatusTag";
import { TicketTypeTag } from "./TicketTypeTag";

export function ViewTicketDialog({ ticket }: ViewTicketDialogProps) {
  const content = TICKETS_CONTENT;
  const { closeDialog } = useDialog();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();

  const [status, setStatus] = useState<TicketStatusValue>(
    ticket.status === "NEW" ? "VIEWED" : ticket.status,
  );

  const marked = useRef(false);

  useEffect(() => {
    if (ticket.status !== "NEW" || marked.current) return;

    marked.current = true;

    markTicketViewedAction(ticket.id)
      .then((result) => {
        if (result.ok) return;

        setStatus("NEW");
        toast.error(result.message);
      })
      .catch(() => {
        setStatus("NEW");
        toast.error(TICKETS_CONTENT.errors.saveFailed);
      });
  }, [ticket.id, ticket.status, toast]);

  const handleChange = (next: ManageableTicketStatusValue) => {
    if (next === status) return;

    const previous = status;

    setStatus(next);

    startTransition(async () => {
      const result = await setTicketStatusAction(ticket.id, next);

      if (!result.ok) {
        setStatus(previous);
        toast.error(result.message);
        return;
      }

      toast.success(content.toast.statusUpdated);
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex max-h-[65vh] flex-col gap-5 overflow-y-auto pb-1.5 pe-3 ps-1 pt-1">
        <header className="flex flex-wrap items-center gap-2">
          <h3 className="wrap-break-word text-lg font-semibold">
            {getFullName(ticket)}
          </h3>

          <TicketTypeTag clientType={ticket.clientType} />

          <TicketStatusTag status={status} />
        </header>

        <TicketDetails ticket={ticket} />

        {ticket.notes && (
          <section className="flex flex-col gap-2">
            <h4 className="text-sm font-medium">{content.fields.notes}</h4>

            <p className="whitespace-pre-wrap wrap-break-word border-2 border-border p-3 text-sm leading-7">
              {ticket.notes}
            </p>
          </section>
        )}

        <TicketStatusPicker
          value={status}
          disabled={pending}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pb-1.5 pe-1.5 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <TicketContactActions whatsapp={ticket.whatsapp} showLabels />
        </div>

        <Button variant="outline" color="NEUTRAL" onClick={closeDialog}>
          {content.view.close}
        </Button>
      </div>
    </div>
  );
}

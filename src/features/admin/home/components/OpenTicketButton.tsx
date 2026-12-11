"use client";

import { Eye } from "lucide-react";

import { Button } from "@/components/custom/button";
import { ViewTicketDialog } from "@/features/admin/tickets/components/ViewTicketDialog";
import { TICKETS_CONTENT } from "@/features/admin/tickets/content";
import { useDialog } from "@/providers/dialog";

import { HOME_CONTENT } from "../content";
import type { OpenTicketButtonProps } from "../types";

export function OpenTicketButton({ ticket }: OpenTicketButtonProps) {
  const { openDialog } = useDialog();

  const handleOpen = () => {
    openDialog({
      title: TICKETS_CONTENT.view.title,
      size: "lg",
      children: <ViewTicketDialog ticket={ticket} />,
    });
  };

  return (
    <Button variant="outline" color="MAIN" size="sm" onClick={handleOpen}>
      <Eye aria-hidden="true" className="size-4" />
      {HOME_CONTENT.tickets.recent.open}
    </Button>
  );
}

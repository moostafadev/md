import type { AdminTicket, TicketCounts } from "@/server/tickets/types";
import type {
  ManageableTicketStatusValue,
  TicketStatusValue,
} from "@/shared/tickets/constants";

export type TicketActionResult = { ok: true } | { ok: false; message: string };

export type TicketsSearchParams = Record<string, string | string[] | undefined>;

export type TicketsPageProps = {
  searchParams: Promise<TicketsSearchParams>;
};

export type TicketField = {
  label: string;
  value: string;
  ltr: boolean;
};

export type TicketsFilterProps = {
  active: TicketStatusValue | null;
  counts: TicketCounts;
};

export type TicketsTableProps = {
  tickets: AdminTicket[];
};

export type TicketRowProps = {
  ticket: AdminTicket;
};

export type TicketStatusTagProps = {
  status: TicketStatusValue;
};

export type TicketTypeTagProps = {
  clientType: AdminTicket["clientType"];
};

export type TicketContactActionsProps = {
  whatsapp: string;
  showLabels?: boolean;
};

export type TicketDetailsProps = {
  ticket: AdminTicket;
};

export type TicketStatusPickerProps = {
  value: TicketStatusValue;
  disabled: boolean;
  onChange: (status: ManageableTicketStatusValue) => void;
};

export type ViewTicketDialogProps = {
  ticket: AdminTicket;
};

export type DeleteTicketDialogProps = {
  id: string;
  name: string;
};

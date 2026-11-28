import type { COLOR } from "@/constants/types";
import type { TicketStatusValue } from "@/shared/tickets/constants";

export const TICKETS_STATUS_PARAM = "status";

export const TICKETS_PAGE_PARAM = "page";

export const TICKETS_TIME_ZONE = "Africa/Cairo";

export const TICKET_STATUS_COLORS: Record<TicketStatusValue, COLOR> = {
  NEW: "WARNING",
  VIEWED: "NEUTRAL",
  CONTACTED: "SUCCESS",
  CANCELED: "DANGER",
};

export const TICKET_CLIENT_COLORS = {
  CUSTOMER: "MAIN",
  COMPANY: "INFO",
} as const satisfies Record<string, COLOR>;

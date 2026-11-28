import type { Locale } from "@/shared/i18n/config";
import type { TicketStatusValue } from "@/shared/tickets/constants";

export type AdminTicket = {
  id: string;
  clientType: "CUSTOMER" | "COMPANY";
  status: TicketStatusValue;
  locale: string;
  firstName: string;
  lastName: string;
  whatsapp: string;
  companyName: string | null;
  jobTitle: string | null;
  companySize: string | null;
  interest: "SERVICE" | "PRODUCT" | null;
  choiceTitle: string | null;
  offerTitle: string | null;
  employmentType: string | null;
  workMode: string | null;
  notes: string | null;
  createdAt: string;
};

export type TicketCounts = Record<TicketStatusValue, number>;

export type TicketsQuery = {
  status: TicketStatusValue | null;
  page: number;
};

export type AdminTicketsPage = {
  tickets: AdminTicket[];
  counts: TicketCounts;
  total: number;
  page: number;
  totalPages: number;
};

export type TicketMeta = {
  locale: Locale;
  ipHash: string;
  choiceTitle: string | null;
};

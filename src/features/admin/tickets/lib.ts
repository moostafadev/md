import { TICKETS_PATH } from "@/server/tickets/constants";
import type { AdminTicket, TicketsQuery } from "@/server/tickets/types";
import { TICKET_FILTER_STATUSES } from "@/shared/tickets/constants";
import type { TicketStatusValue } from "@/shared/tickets/constants";

import {
  TICKETS_PAGE_PARAM,
  TICKETS_STATUS_PARAM,
  TICKETS_TIME_ZONE,
} from "./constants";
import { TICKETS_CONTENT } from "./content";
import type { TicketField, TicketsSearchParams } from "./types";

const numberFormatter = new Intl.NumberFormat("ar-EG");

const dateTimeFormatter = new Intl.DateTimeFormat("ar-EG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: TICKETS_TIME_ZONE,
});

export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatDateTime = (value: string) =>
  dateTimeFormatter.format(new Date(value));

export const getFullName = (ticket: AdminTicket) =>
  `${ticket.firstName} ${ticket.lastName}`;

export const getWhatsappHref = (whatsapp: string) =>
  `https://wa.me/${whatsapp}`;

export const getCallHref = (whatsapp: string) => `tel:+${whatsapp}`;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function parseTicketsQuery(params: TicketsSearchParams): TicketsQuery {
  const rawStatus = first(params[TICKETS_STATUS_PARAM])?.toUpperCase();
  const rawPage = Number.parseInt(first(params[TICKETS_PAGE_PARAM]) ?? "1", 10);

  return {
    status:
      TICKET_FILTER_STATUSES.find((status) => status === rawStatus) ?? null,
    page: Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1,
  };
}

export function getTicketsHref(status: TicketStatusValue | null, page = 1) {
  const search = new URLSearchParams();

  if (status) search.set(TICKETS_STATUS_PARAM, status.toLowerCase());
  if (page > 1) search.set(TICKETS_PAGE_PARAM, String(page));

  const query = search.toString();

  return query ? `${TICKETS_PATH}?${query}` : TICKETS_PATH;
}

function translate(map: Record<string, string>, key: string | null) {
  if (!key) return null;

  return map[key] ?? key;
}

export function getTicketFields(ticket: AdminTicket): TicketField[] {
  const content = TICKETS_CONTENT;
  const labels = content.fields;

  const common: [string, string | null, boolean?][] = [
    [labels.whatsapp, `+${ticket.whatsapp}`, true],
    [labels.language, translate(content.languages, ticket.locale)],
    [labels.createdAt, formatDateTime(ticket.createdAt)],
  ];

  const specific: [string, string | null, boolean?][] =
    ticket.clientType === "COMPANY"
      ? [
          [labels.companyName, ticket.companyName],
          [labels.jobTitle, ticket.jobTitle],
          [
            labels.companySize,
            translate(content.companySizes, ticket.companySize),
          ],
          [labels.offerTitle, ticket.offerTitle],
          [
            labels.employmentType,
            translate(content.employmentTypes, ticket.employmentType),
          ],
          [labels.workMode, translate(content.workModes, ticket.workMode)],
        ]
      : [
          [
            labels.interest,
            ticket.interest ? content.interests[ticket.interest] : null,
          ],
          [
            ticket.interest === "PRODUCT" ? labels.product : labels.service,
            ticket.choiceTitle,
          ],
        ];

  return [...common, ...specific].flatMap(([label, value, ltr]) =>
    value ? [{ label, value, ltr: Boolean(ltr) }] : [],
  );
}

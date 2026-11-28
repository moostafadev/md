export const TICKET_STATUSES = [
  "NEW",
  "VIEWED",
  "CONTACTED",
  "CANCELED",
] as const;

export type TicketStatusValue = (typeof TICKET_STATUSES)[number];

export const TICKET_MANAGEABLE_STATUSES = ["CONTACTED", "CANCELED"] as const;

export type ManageableTicketStatusValue =
  (typeof TICKET_MANAGEABLE_STATUSES)[number];

export const TICKET_FILTER_STATUSES = ["NEW", "CONTACTED", "CANCELED"] as const;

export const TICKET_INTERESTS = ["service", "product"] as const;

export const TICKET_COMPANY_SIZES = [
  "small",
  "medium",
  "large",
  "enterprise",
] as const;

export const TICKET_EMPLOYMENT_TYPES = [
  "fullTime",
  "partTime",
  "contract",
  "freelance",
] as const;

export const TICKET_WORK_MODES = ["remote", "onsite", "hybrid"] as const;

export const TICKET_WHATSAPP_PATTERN = /^\d{8,15}$/;

export const TICKET_CHOICE_ID_PATTERN = /^[a-f\d]{24}$/i;

export const TICKET_LIMITS = {
  name: 100,
  company: 120,
  title: 160,
  notes: 1000,
} as const;

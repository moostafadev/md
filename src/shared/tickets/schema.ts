import { z } from "zod";

import {
  TICKET_CHOICE_ID_PATTERN,
  TICKET_COMPANY_SIZES,
  TICKET_EMPLOYMENT_TYPES,
  TICKET_INTERESTS,
  TICKET_LIMITS,
  TICKET_MANAGEABLE_STATUSES,
  TICKET_STATUSES,
  TICKET_WHATSAPP_PATTERN,
  TICKET_WORK_MODES,
} from "./constants";

const requiredText = (max: number) => z.string().trim().min(1).max(max);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => value || null);

const person = {
  firstName: requiredText(TICKET_LIMITS.name),
  lastName: requiredText(TICKET_LIMITS.name),
  whatsapp: z.string().trim().regex(TICKET_WHATSAPP_PATTERN),
  notes: optionalText(TICKET_LIMITS.notes),
};

const customerSchema = z.object({
  clientType: z.literal("customer"),
  ...person,
  interest: z.enum(TICKET_INTERESTS),
  choice: z.string().trim().regex(TICKET_CHOICE_ID_PATTERN),
});

const companySchema = z.object({
  clientType: z.literal("company"),
  ...person,
  companyName: requiredText(TICKET_LIMITS.company),
  jobTitle: optionalText(TICKET_LIMITS.company),
  companySize: z
    .enum(TICKET_COMPANY_SIZES)
    .or(z.literal(""))
    .transform((value) => value || null),
  offerTitle: requiredText(TICKET_LIMITS.title),
  employmentType: z.enum(TICKET_EMPLOYMENT_TYPES),
  workMode: z.enum(TICKET_WORK_MODES),
});

export const ticketSchema = z.discriminatedUnion("clientType", [
  customerSchema,
  companySchema,
]);

export const ticketStatusSchema = z.enum(TICKET_STATUSES);

export const manageableTicketStatusSchema = z.enum(TICKET_MANAGEABLE_STATUSES);

export type TicketInput = z.infer<typeof ticketSchema>;

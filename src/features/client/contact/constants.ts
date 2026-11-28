import type { Variants } from "motion/react";

import {
  TICKET_LIMITS,
  TICKET_WHATSAPP_PATTERN,
} from "@/shared/tickets/constants";

import type { ContactFormValues, StepId } from "./types";

export const CUSTOMER_STEPS: StepId[] = [
  "type",
  "info",
  "interest",
  "choice",
  "notes",
];

export const COMPANY_STEPS: StepId[] = [
  "type",
  "company",
  "info",
  "job",
  "notes",
];

export const STEP_FIELDS: Record<StepId, (keyof ContactFormValues)[]> = {
  type: ["clientType"],
  company: ["companyName"],
  info: ["firstName", "lastName", "whatsapp"],
  interest: ["interest"],
  choice: ["choice"],
  job: ["offerTitle", "employmentType", "workMode"],
  notes: ["notes"],
};

export const DEFAULT_VALUES: ContactFormValues = {
  clientType: "",
  companyName: "",
  jobTitle: "",
  companySize: "",
  firstName: "",
  lastName: "",
  whatsapp: "",
  interest: "",
  choice: "",
  offerTitle: "",
  employmentType: "",
  workMode: "",
  notes: "",
};

export const WHATSAPP_PATTERN = TICKET_WHATSAPP_PATTERN;

export const NOTES_MAX_LENGTH = TICKET_LIMITS.notes;

export const AUTO_ADVANCE_DELAY = 240;

const SLIDE_DISTANCE = 28;

export const STEP_VARIANTS: Variants = {
  enter: (slide: number) => ({ opacity: 0, x: slide * SLIDE_DISTANCE }),
  center: { opacity: 1, x: 0 },
  exit: (slide: number) => ({ opacity: 0, x: slide * -SLIDE_DISTANCE }),
};

export const STEP_TRANSITION = { duration: 0.22, ease: "easeOut" } as const;

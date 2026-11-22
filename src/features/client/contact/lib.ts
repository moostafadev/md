import { COMPANY_STEPS, CUSTOMER_STEPS } from "./constants";
import type {
  ContactFormValues,
  ContactWizardLabels,
  GreetingKey,
  NotesVariant,
  StepCopy,
  StepId,
} from "./types";

const NOTES_GREETING_KEYS: Record<NotesVariant, GreetingKey> = {
  service: "notesService",
  product: "notesProduct",
  job: "notesJob",
};

export function getSteps(
  clientType: ContactFormValues["clientType"],
): StepId[] {
  return clientType === "company" ? COMPANY_STEPS : CUSTOMER_STEPS;
}

export function getNotesVariant(
  clientType: ContactFormValues["clientType"],
  interest: ContactFormValues["interest"],
): NotesVariant {
  if (clientType === "company") return "job";

  return interest === "product" ? "product" : "service";
}

export function getStepCopy(
  stepId: StepId,
  interest: ContactFormValues["interest"],
  labels: ContactWizardLabels,
): StepCopy {
  switch (stepId) {
    case "type":
      return labels.type;
    case "company":
      return labels.company;
    case "info":
      return labels.info;
    case "interest":
      return labels.interest;
    case "choice":
      return interest === "product" ? labels.product : labels.service;
    case "job":
      return labels.job;
    case "notes":
      return labels.notes;
  }
}

export function getGreetingKey(
  stepId: StepId,
  clientType: ContactFormValues["clientType"],
  interest: ContactFormValues["interest"],
  hasName: boolean,
): GreetingKey {
  const isCompany = clientType === "company";

  switch (stepId) {
    case "type":
      return "type";
    case "company":
      return "companyIntro";
    case "info":
      if (isCompany) return hasName ? "infoCompanyNamed" : "infoCompany";
      return hasName ? "infoCustomerNamed" : "infoCustomer";
    case "interest":
      return "interest";
    case "choice":
      return interest === "product" ? "choiceProduct" : "choiceService";
    case "job":
      return "job";
    case "notes":
      return NOTES_GREETING_KEYS[getNotesVariant(clientType, interest)];
  }
}

export function fillTemplate(template: string, params: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    params[key] ? params[key] : match,
  );
}

export function formatStepLabel(
  template: string,
  current: number,
  total: number,
) {
  return fillTemplate(template, {
    current: String(current),
    total: String(total),
  });
}

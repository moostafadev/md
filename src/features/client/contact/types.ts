import type { OptionGridOption } from "@/components/custom/option-grid";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/translations/ar";

export type ContactPageProps = {
  locale: Locale;
};

export type ClientType = "customer" | "company";

export type InterestType = "service" | "product";

export type NotesVariant = "service" | "product" | "job";

export type StepId =
  | "type"
  | "company"
  | "info"
  | "interest"
  | "choice"
  | "job"
  | "notes";

export type ContactFormValues = {
  clientType: ClientType | "";
  companyName: string;
  jobTitle: string;
  companySize: string;
  firstName: string;
  lastName: string;
  whatsapp: string;
  interest: InterestType | "";
  choice: string;
  offerTitle: string;
  employmentType: string;
  workMode: string;
  notes: string;
};

export type GreetingProfile = Pick<
  ContactFormValues,
  "clientType" | "firstName" | "companyName" | "interest" | "choice"
>;

export type ContactWizardLabels = Dictionary["contact"]["wizard"];

export type GreetingKey = keyof ContactWizardLabels["greeting"];

export type WizardOption = OptionGridOption;

export type StepCopy = {
  title: string;
  description: string;
};

export type ContactWizardOptions = {
  clientTypes: WizardOption[];
  interests: WizardOption[];
  services: WizardOption[];
  products: WizardOption[];
  companySizes: WizardOption[];
  employmentTypes: WizardOption[];
  workModes: WizardOption[];
};

export type SubmitFailureReason = "invalid" | "rateLimited" | "failed";

export type SubmitTicketResult =
  | { ok: true }
  | { ok: false; reason: SubmitFailureReason };

export type WizardMessages = Record<SubmitFailureReason, string> & {
  success: string;
};

export type UseContactWizardOptions = {
  locale: Locale;
  messages: WizardMessages;
};

export type ContactWizardProps = {
  locale: Locale;
  labels: ContactWizardLabels;
  options: ContactWizardOptions;
  isRtl: boolean;
};

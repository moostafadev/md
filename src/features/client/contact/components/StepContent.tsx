import { getNotesVariant } from "../lib";
import type {
  ContactFormValues,
  ContactWizardLabels,
  ContactWizardOptions,
  StepId,
} from "../types";
import { ChoiceStep } from "./steps/ChoiceStep";
import { CompanyStep } from "./steps/CompanyStep";
import { InfoStep } from "./steps/InfoStep";
import { InterestStep } from "./steps/InterestStep";
import { JobStep } from "./steps/JobStep";
import { NotesStep } from "./steps/NotesStep";
import { TypeStep } from "./steps/TypeStep";

type StepContentProps = {
  stepId: StepId;
  clientType: ContactFormValues["clientType"];
  interest: ContactFormValues["interest"];
  labels: ContactWizardLabels;
  options: ContactWizardOptions;
  onAutoAdvance: () => void;
  onSelectInterest: (value: string) => void;
};

export function StepContent({
  stepId,
  clientType,
  interest,
  labels,
  options,
  onAutoAdvance,
  onSelectInterest,
}: StepContentProps) {
  switch (stepId) {
    case "type":
      return (
        <TypeStep
          labels={labels}
          options={options.clientTypes}
          onSelect={onAutoAdvance}
        />
      );
    case "company":
      return <CompanyStep labels={labels} sizes={options.companySizes} />;
    case "info":
      return <InfoStep labels={labels} />;
    case "interest":
      return (
        <InterestStep
          labels={labels}
          options={options.interests}
          onSelect={onSelectInterest}
        />
      );
    case "choice":
      return (
        <ChoiceStep
          isProduct={interest === "product"}
          labels={labels}
          services={options.services}
          products={options.products}
          onSelect={onAutoAdvance}
        />
      );
    case "job":
      return (
        <JobStep
          labels={labels}
          employmentTypes={options.employmentTypes}
          workModes={options.workModes}
        />
      );
    case "notes":
      return (
        <NotesStep
          variant={getNotesVariant(clientType, interest)}
          labels={labels}
        />
      );
  }
}

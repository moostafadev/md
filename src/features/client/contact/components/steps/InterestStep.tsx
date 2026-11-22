import { OptionGrid } from "@/components/custom/option-grid";

import type {
  ContactFormValues,
  ContactWizardLabels,
  WizardOption,
} from "../../types";

type InterestStepProps = {
  labels: ContactWizardLabels;
  options: WizardOption[];
  onSelect: (value: string) => void;
};

export function InterestStep({ labels, options, onSelect }: InterestStepProps) {
  return (
    <OptionGrid<ContactFormValues>
      name="interest"
      label={labels.interest.title}
      options={options}
      rules={{ required: labels.required }}
      onSelect={onSelect}
    />
  );
}

import { OptionGrid } from "@/components/custom/option-grid";

import type {
  ContactFormValues,
  ContactWizardLabels,
  WizardOption,
} from "../../types";

type TypeStepProps = {
  labels: ContactWizardLabels;
  options: WizardOption[];
  onSelect: () => void;
};

export function TypeStep({ labels, options, onSelect }: TypeStepProps) {
  return (
    <OptionGrid<ContactFormValues>
      name="clientType"
      label={labels.type.title}
      options={options}
      rules={{ required: labels.required }}
      onSelect={onSelect}
    />
  );
}

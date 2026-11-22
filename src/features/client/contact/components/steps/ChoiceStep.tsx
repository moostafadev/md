import { OptionGrid } from "@/components/custom/option-grid";

import type {
  ContactFormValues,
  ContactWizardLabels,
  WizardOption,
} from "../../types";

type ChoiceStepProps = {
  isProduct: boolean;
  labels: ContactWizardLabels;
  services: WizardOption[];
  products: WizardOption[];
  onSelect: () => void;
};

export function ChoiceStep({
  isProduct,
  labels,
  services,
  products,
  onSelect,
}: ChoiceStepProps) {
  return (
    <OptionGrid<ContactFormValues>
      name="choice"
      label={isProduct ? labels.product.title : labels.service.title}
      options={isProduct ? products : services}
      columns={isProduct ? 1 : 2}
      rules={{ required: labels.required }}
      onSelect={onSelect}
    />
  );
}

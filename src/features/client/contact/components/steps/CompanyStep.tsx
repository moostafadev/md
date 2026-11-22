import { Input } from "@/components/custom/input";
import { Select } from "@/components/custom/select";

import type {
  ContactFormValues,
  ContactWizardLabels,
  WizardOption,
} from "../../types";

type CompanyStepProps = {
  labels: ContactWizardLabels;
  sizes: WizardOption[];
};

export function CompanyStep({ labels, sizes }: CompanyStepProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input<ContactFormValues>
        name="companyName"
        label={labels.company.name}
        placeholder={labels.company.namePlaceholder}
        rules={{ required: labels.required }}
      />
      <Input<ContactFormValues>
        name="jobTitle"
        label={labels.company.jobTitle}
        placeholder={labels.company.jobTitlePlaceholder}
      />
      <Select<ContactFormValues>
        name="companySize"
        label={labels.company.size}
        placeholder={labels.company.sizePlaceholder}
        options={sizes}
      />
    </div>
  );
}

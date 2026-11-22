import { Input } from "@/components/custom/input";
import { Select } from "@/components/custom/select";

import type {
  ContactFormValues,
  ContactWizardLabels,
  WizardOption,
} from "../../types";

type JobStepProps = {
  labels: ContactWizardLabels;
  employmentTypes: WizardOption[];
  workModes: WizardOption[];
};

export function JobStep({ labels, employmentTypes, workModes }: JobStepProps) {
  const required = labels.required;

  return (
    <div className="flex flex-col gap-4">
      <Input<ContactFormValues>
        name="offerTitle"
        label={labels.job.offerTitle}
        placeholder={labels.job.offerTitlePlaceholder}
        rules={{ required }}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select<ContactFormValues>
          name="employmentType"
          label={labels.job.employmentType}
          placeholder={labels.job.employmentTypePlaceholder}
          options={employmentTypes}
          rules={{ required }}
        />
        <Select<ContactFormValues>
          name="workMode"
          label={labels.job.workMode}
          placeholder={labels.job.workModePlaceholder}
          options={workModes}
          rules={{ required }}
        />
      </div>
    </div>
  );
}

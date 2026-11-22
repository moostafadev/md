import { Input } from "@/components/custom/input";

import { WHATSAPP_PATTERN } from "../../constants";
import type { ContactFormValues, ContactWizardLabels } from "../../types";

type InfoStepProps = {
  labels: ContactWizardLabels;
};

export function InfoStep({ labels }: InfoStepProps) {
  const required = labels.required;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input<ContactFormValues>
          name="firstName"
          label={labels.info.firstName}
          placeholder={labels.info.firstNamePlaceholder}
          rules={{ required }}
        />
        <Input<ContactFormValues>
          name="lastName"
          label={labels.info.lastName}
          placeholder={labels.info.lastNamePlaceholder}
          rules={{ required }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Input<ContactFormValues>
          name="whatsapp"
          type="tel"
          showIconLabel
          label={labels.info.whatsapp}
          placeholder={labels.info.whatsappPlaceholder}
          rules={{
            required,
            pattern: {
              value: WHATSAPP_PATTERN,
              message: labels.invalidWhatsapp,
            },
          }}
        />
        <p className="text-xs leading-6 text-muted-foreground">
          {labels.info.whatsappHint}
        </p>
      </div>
    </div>
  );
}

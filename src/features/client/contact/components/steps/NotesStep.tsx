import { Textarea } from "@/components/custom/textarea";

import { NOTES_MAX_LENGTH } from "../../constants";
import type {
  ContactFormValues,
  ContactWizardLabels,
  NotesVariant,
} from "../../types";

type NotesStepProps = {
  variant: NotesVariant;
  labels: ContactWizardLabels;
};

export function NotesStep({ variant, labels }: NotesStepProps) {
  const placeholders: Record<NotesVariant, string> = {
    service: labels.notes.servicePlaceholder,
    product: labels.notes.productPlaceholder,
    job: labels.notes.jobPlaceholder,
  };

  return (
    <Textarea<ContactFormValues>
      name="notes"
      rows={6}
      label={labels.notes.label}
      placeholder={placeholders[variant]}
      rules={{
        maxLength: { value: NOTES_MAX_LENGTH, message: labels.notesTooLong },
      }}
    />
  );
}

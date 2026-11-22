import { fillTemplate, getGreetingKey } from "../lib";
import type {
  ContactWizardLabels,
  ContactWizardOptions,
  GreetingProfile,
  StepId,
} from "../types";

type StepGreetingProps = {
  stepId: StepId;
  profile: GreetingProfile;
  labels: ContactWizardLabels;
  options: ContactWizardOptions;
};

export function StepGreeting({
  stepId,
  profile,
  labels,
  options,
}: StepGreetingProps) {
  const name = profile.firstName.trim();
  const key = getGreetingKey(
    stepId,
    profile.clientType,
    profile.interest,
    name.length > 0,
  );

  const choiceOptions =
    profile.interest === "product" ? options.products : options.services;
  const choiceLabel =
    choiceOptions.find((option) => option.value === profile.choice)?.label ??
    "";

  const message = fillTemplate(labels.greeting[key], {
    name,
    company: profile.companyName.trim(),
    choice: choiceLabel,
  });

  return (
    <div className="flex animate-[hero-fade-up_0.45s_cubic-bezier(0.22,1,0.36,1)_both] items-start gap-3 border-2 border-primary/30 bg-primary/5 p-3">
      <span
        aria-hidden="true"
        className="mt-2.5 size-2 shrink-0 animate-pulse bg-primary"
      />
      <p className="text-sm font-medium leading-7 text-primary">{message}</p>
    </div>
  );
}

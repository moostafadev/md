"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useToast } from "@/providers/toast";

import { submitTicketAction } from "../actions";
import { AUTO_ADVANCE_DELAY, DEFAULT_VALUES, STEP_FIELDS } from "../constants";
import { getSteps } from "../lib";
import type {
  ContactFormValues,
  GreetingProfile,
  UseContactWizardOptions,
} from "../types";

function pickProfile(values: ContactFormValues): GreetingProfile {
  return {
    clientType: values.clientType,
    firstName: values.firstName,
    companyName: values.companyName,
    interest: values.interest,
    choice: values.choice,
  };
}

export function useContactWizard({
  locale,
  messages,
}: UseContactWizardOptions) {
  const { toast } = useToast();
  const methods = useForm<ContactFormValues>({
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const clientType = useWatch({ control: methods.control, name: "clientType" });
  const interest = useWatch({ control: methods.control, name: "interest" });

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1 | 0>(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);
  const [profile, setProfile] = useState<GreetingProfile>(() =>
    pickProfile(DEFAULT_VALUES),
  );
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const steps = getSteps(clientType);
  const stepId = steps[index];
  const isFirst = index === 0;
  const isLast = index === steps.length - 1;

  useEffect(() => () => clearTimeout(timer.current), []);

  const goTo = useCallback(
    (delta: 1 | -1) => {
      if (delta === 1) setProfile(pickProfile(methods.getValues()));
      setDirection(delta);
      setIndex((current) => Math.max(0, current + delta));
    },
    [methods],
  );

  const back = useCallback(() => goTo(-1), [goTo]);

  const autoAdvance = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => goTo(1), AUTO_ADVANCE_DELAY);
  }, [goTo]);

  const selectInterest = useCallback(
    (value: string) => {
      if (methods.getValues("interest") !== value)
        methods.setValue("choice", "");
      autoAdvance();
    },
    [methods, autoAdvance],
  );

  const proceed = useCallback(async () => {
    if (submitting) return;

    const valid = await methods.trigger(STEP_FIELDS[stepId]);
    if (!valid) return;

    if (!isLast) {
      goTo(1);
      return;
    }

    setSubmitting(true);

    try {
      const values = methods.getValues();
      const result = await submitTicketAction(values, locale);

      if (!result.ok) {
        toast.error(messages[result.reason]);
        return;
      }

      setSubmitted(values);
      toast.success(messages.success);
    } catch {
      toast.error(messages.failed);
    } finally {
      setSubmitting(false);
    }
  }, [submitting, methods, stepId, isLast, goTo, toast, locale, messages]);

  const reset = useCallback(() => {
    methods.reset(DEFAULT_VALUES);
    setProfile(pickProfile(DEFAULT_VALUES));
    setIndex(0);
    setDirection(0);
    setSubmitted(null);
  }, [methods]);

  return {
    methods,
    steps,
    stepId,
    index,
    direction,
    clientType,
    interest,
    profile,
    isFirst,
    isLast,
    submitting,
    submitted,
    proceed,
    back,
    autoAdvance,
    selectInterest,
    reset,
  };
}

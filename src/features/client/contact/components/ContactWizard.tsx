"use client";

import { useRef } from "react";
import type { FormEvent } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "motion/react";
import { FormProvider } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { Card } from "@/components/custom/card";

import { STEP_TRANSITION, STEP_VARIANTS } from "../constants";
import { useContactWizard } from "../hooks/useContactWizard";
import { formatStepLabel, getStepCopy } from "../lib";
import type { ContactWizardProps } from "../types";
import { StepContent } from "./StepContent";
import { StepGreeting } from "./StepGreeting";
import { StepProgress } from "./StepProgress";

const SuccessView = dynamic(() => import("./SuccessView"));

const FOCUSABLE = "input, textarea, button[aria-pressed]";

export function ContactWizard({
  locale,
  labels,
  options,
  isRtl,
}: ContactWizardProps) {
  const wizard = useContactWizard({
    locale,
    messages: { success: labels.success.toast, ...labels.errors },
  });
  const panelRef = useRef<HTMLDivElement>(null);

  const {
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
  } = wizard;

  const cardClassName =
    "mx-auto flex w-full max-w-2xl flex-col gap-5 p-4 md:gap-6 md:p-6";

  if (submitted) {
    return (
      <Card className={cardClassName}>
        <SuccessView
          values={submitted}
          labels={labels}
          onReset={wizard.reset}
        />
      </Card>
    );
  }

  const copy = getStepCopy(stepId, interest, labels);
  const slide = direction * (isRtl ? -1 : 1);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void wizard.proceed();
  };

  const focusFirstField = () => {
    if (direction === 0) return;
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({
      preventScroll: true,
    });
  };

  return (
    <Card className={cardClassName}>
      <StepProgress
        current={index + 1}
        total={steps.length}
        label={formatStepLabel(labels.stepOf, index + 1, steps.length)}
      />

      <FormProvider {...methods}>
        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <LazyMotion features={domAnimation}>
            <MotionConfig reducedMotion="user">
              <div className="-m-2 overflow-x-clip p-2">
                <AnimatePresence mode="wait" initial={false} custom={slide}>
                  <m.div
                    key={stepId}
                    ref={panelRef}
                    custom={slide}
                    variants={STEP_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={STEP_TRANSITION}
                    onAnimationComplete={focusFirstField}
                    className="flex flex-col gap-5"
                  >
                    <StepGreeting
                      stepId={stepId}
                      profile={profile}
                      labels={labels}
                      options={options}
                    />

                    <header className="flex flex-col gap-2">
                      <h2 className="text-2xl font-bold md:text-3xl">
                        {copy.title}
                      </h2>
                      <p className="leading-7 text-muted-foreground">
                        {copy.description}
                      </p>
                    </header>

                    <StepContent
                      stepId={stepId}
                      clientType={clientType}
                      interest={interest}
                      labels={labels}
                      options={options}
                      onAutoAdvance={wizard.autoAdvance}
                      onSelectInterest={wizard.selectInterest}
                    />
                  </m.div>
                </AnimatePresence>
              </div>
            </MotionConfig>
          </LazyMotion>

          <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
            {isFirst ? (
              <span />
            ) : (
              <Button
                type="button"
                variant="outline"
                color="NEUTRAL"
                onClick={wizard.back}
                disabled={submitting}
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4 rtl:rotate-180"
                />
                {labels.back}
              </Button>
            )}

            <Button
              type="submit"
              color="MAIN"
              shadow
              loading={submitting}
              className="mb-1.5 me-1.5"
            >
              {isLast ? labels.submit : labels.next}
              {!isLast && (
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 rtl:rotate-180"
                />
              )}
            </Button>
          </div>
        </form>
      </FormProvider>
    </Card>
  );
}

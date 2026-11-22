"use client";

import { Fragment } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import type { Variants } from "motion/react";

import { Button, ButtonLink } from "@/components/custom/button";
import { Logo } from "@/components/custom/logo";

import { fillTemplate } from "../lib";
import type { ContactFormValues, ContactWizardLabels } from "../types";

type SuccessViewProps = {
  values: ContactFormValues;
  labels: ContactWizardLabels;
  onReset: () => void;
};

type Particle = {
  x: number;
  y: number;
  rotate: number;
  className: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

const PARTICLE_COLORS = ["bg-primary", "bg-success", "bg-warning"] as const;
const PARTICLE_COUNT = 12;
const PARTICLE_BASE_DELAY = 0.75;

const PARTICLES: Particle[] = Array.from(
  { length: PARTICLE_COUNT },
  (_, index) => {
    const angle = (index / PARTICLE_COUNT) * Math.PI * 2;
    const distance = index % 2 === 0 ? 120 : 84;

    return {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance * 0.8),
      rotate: index % 2 === 0 ? 180 : -180,
      className: PARTICLE_COLORS[index % PARTICLE_COLORS.length],
    };
  },
);

const TEXT_START = 1.15;

const textStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: TEXT_START } },
};

const wordRise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const blockRise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function SuccessView({
  values,
  labels,
  onReset,
}: SuccessViewProps) {
  const isCompany = values.clientType === "company";
  const params = {
    name: values.firstName.trim(),
    company: values.companyName.trim(),
  };

  const title = fillTemplate(
    isCompany ? labels.success.titleCompany : labels.success.title,
    params,
  );
  const description = fillTemplate(
    isCompany ? labels.success.descriptionCompany : labels.success.description,
    params,
  );

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div
          role="status"
          className="flex flex-col items-center gap-8 py-4 text-center md:py-8"
        >
          <div className="relative flex h-40 w-full items-center justify-center">
            {PARTICLES.map((particle, index) => (
              <m.span
                key={index}
                aria-hidden="true"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: particle.x,
                  y: particle.y,
                  scale: [0, 1, 0.5],
                  rotate: particle.rotate,
                }}
                transition={{
                  duration: 1.3,
                  delay: PARTICLE_BASE_DELAY + index * 0.03,
                  ease: EASE,
                }}
                className={`absolute size-2.5 ${particle.className}`}
              />
            ))}

            <m.div
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="surface relative flex flex-col items-center gap-3 border-2 border-(--edge) px-8 py-6 shadow-[6px_6px_0_0_var(--edge)] rtl:shadow-[-6px_6px_0_0_var(--edge)]"
            >
              <m.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
                dir="ltr"
                className="text-foreground"
              >
                <Logo size="xl" accent="green" />
              </m.div>

              <m.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
                className="h-1 w-full origin-left bg-[#16a34a]"
              />

              <m.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 16,
                  delay: 0.85,
                }}
                className="absolute -end-4 -top-4 flex size-9 items-center justify-center border-2 border-(--edge) bg-success text-success-foreground"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                >
                  <m.path
                    d="M20 6 9 17l-5-5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 1, ease: "easeOut" }}
                  />
                </svg>
              </m.span>
            </m.div>
          </div>

          <m.div
            variants={textStagger}
            initial="hidden"
            animate="show"
            className="flex max-w-md flex-col items-center gap-3"
          >
            <h2 className="text-2xl font-bold md:text-3xl">
              {title.split(" ").map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <m.span variants={wordRise} className="inline-block">
                    {word}
                  </m.span>{" "}
                </Fragment>
              ))}
            </h2>

            <m.p
              variants={blockRise}
              className="leading-8 text-muted-foreground"
            >
              {description}
            </m.p>

            <m.p
              variants={blockRise}
              className="text-xs text-muted-foreground/70"
            >
              {labels.success.demoNote}
            </m.p>

            <m.div
              variants={blockRise}
              className="mt-3 flex flex-wrap justify-center gap-3 pe-1.5 pb-1.5"
            >
              <Button
                type="button"
                variant="outline"
                color="NEUTRAL"
                onClick={onReset}
              >
                {labels.success.again}
              </Button>
              <ButtonLink href="/projects" color="MAIN" shadow>
                {labels.success.projects}
              </ButtonLink>
            </m.div>
          </m.div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

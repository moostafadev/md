import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { Check } from "@/components/icons";
import { getT } from "@/shared/i18n/dictionaries";

import { getExperience } from "../data";
import type { AboutSectionProps } from "../types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection({ locale }: AboutSectionProps) {
  const t = getT(locale);
  const experience = getExperience(locale);

  return (
    <section aria-labelledby="experience-heading" className="bg-background">
      <div className="container flex flex-col gap-6 py-12 md:gap-8 md:py-16">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow={t.about.experienceEyebrow}
            title={t.about.experienceTitle}
            description={t.about.experienceDescription}
          />
        </Reveal>

        <ol className="relative flex min-w-0 flex-col gap-3 md:gap-4 before:absolute before:inset-y-3 before:inset-s-0 before:w-0.5 before:bg-linear-to-b before:from-primary before:to-border">
          {[
            {
              key: "frontend",
              title:
                locale === "ar" ? "Frontend Developer" : "Frontend Developer",
              period: experience.frontendPeriod,
              items: experience.frontendItems,
            },
            {
              key: "fullstack",
              title:
                locale === "ar"
                  ? "Full-stack Developer متخصص في Next.js"
                  : "Full-stack Next.js Developer",
              period: experience.fullstackPeriod,
              items: experience.fullstackItems,
            },
          ].map((entry, index) => (
            <li
              key={entry.key}
              className="relative min-w-0 ps-3 sm:ps-4 md:ps-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-s-px top-7 size-3 border-2 border-edge bg-primary ltr:-translate-x-1/2 rtl:translate-x-1/2"
              />

              <Reveal delay={index * 0.08}>
                <Card
                  as="article"
                  className="flex min-w-0 flex-col gap-3 p-3 sm:p-4 md:gap-4"
                >
                  <div className="flex min-w-0 flex-col gap-2 md:gap-3">
                    <Tag
                      color="MAIN"
                      variant="soft"
                      size="sm"
                      className="w-fit max-w-full whitespace-normal! px-1 text-center leading-4 wrap-break-word sm:px-1.5"
                    >
                      {entry.period}
                    </Tag>

                    <h3 className="wrap-break-word text-lg leading-snug font-semibold sm:text-xl md:text-2xl">
                      {entry.title}
                    </h3>

                    <span className="text-sm text-muted-foreground">
                      {experience.type}
                    </span>
                  </div>

                  <ul className="grid min-w-0 gap-2 md:gap-3">
                    {entry.items.map((item) => (
                      <li
                        key={item}
                        className="flex min-w-0 items-start gap-2 md:gap-3"
                      >
                        <Check className="mt-2 size-3.5 shrink-0 text-primary" />
                        <span className="min-w-0 wrap-break-word text-sm leading-6 text-muted-foreground sm:leading-7 md:text-base">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

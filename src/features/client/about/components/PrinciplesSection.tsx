import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { getT } from "@/shared/i18n/dictionaries";

import { getPrinciples } from "../data";
import type { AboutSectionProps } from "../types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function PrinciplesSection({ locale }: AboutSectionProps) {
  const t = getT(locale);
  const principles = getPrinciples(locale);

  return (
    <section aria-labelledby="principles-heading" className="bg-background">
      <div className="container flex flex-col gap-6 md:gap-8 py-12 md:py-16">
        <Reveal>
          <SectionHeading
            id="principles-heading"
            eyebrow={t.about.principlesEyebrow}
            title={t.about.principlesTitle}
            description={t.about.principlesDescription}
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {principles.map((item, index) => {
            const Icon = item.Icon;

            return (
              <Reveal key={item.number} delay={index * 0.08} className="h-full">
                <Card
                  as="article"
                  className="flex h-full flex-col gap-3 md:gap-4 p-3 md:p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center border-2 border-(--edge) bg-accent text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>

                    <Tag color="MAIN" variant="soft" size="xs">
                      {item.number}
                    </Tag>
                  </div>

                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Card } from "@/components/custom/card";
import { getT } from "@/shared/i18n/dictionaries";

import type { AboutSectionProps } from "../types";
import { AboutActions } from "./AboutActions";
import { Reveal } from "./Reveal";

export function AboutCta({ locale }: AboutSectionProps) {
  const t = getT(locale);

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="container pb-12 pt-4 md:pb-16"
    >
      <Reveal>
        <Card className="flex flex-col gap-3 md:gap-4 p-4 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex max-w-xl flex-col gap-1.5 md:gap-2">
            <h2
              id="about-cta-heading"
              className="text-2xl font-bold md:text-3xl"
            >
              {t.about.ctaTitle}
            </h2>
            <p className="leading-7 text-muted-foreground">
              {t.about.ctaDescription}
            </p>
          </div>

          <AboutActions locale={locale} />
        </Card>
      </Reveal>
    </section>
  );
}

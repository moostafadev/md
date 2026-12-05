import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Reveal } from "@/components/custom/reveal";
import { getT } from "@/shared/i18n/dictionaries";

import { SECTION_TONE_CLASSES } from "../constants";
import { getHomeCtaContent } from "../content";
import type { HomePageProps } from "../types";

export function HomeCta({ locale }: HomePageProps) {
  const t = getT(locale);
  const content = getHomeCtaContent(locale);

  return (
    <section
      id="contact-cta"
      aria-labelledby="home-cta-heading"
      className={SECTION_TONE_CLASSES.tinted}
    >
      <div className="container py-12 md:py-16">
        <Reveal>
          <Card className="flex flex-col gap-6 p-5 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8">
            <div className="flex max-w-xl flex-col gap-2 md:gap-3">
              <h2
                id="home-cta-heading"
                className="text-2xl font-bold leading-snug md:text-4xl"
              >
                {content.title}
              </h2>

              <p className="leading-7 text-muted-foreground">
                {content.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pe-1.5 pb-1.5 md:gap-4">
              <ButtonLink href="/contact" color="MAIN" size="lg" shadow>
                {t.common.getInTouch}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 rtl:rotate-180"
                />
              </ButtonLink>

              <ButtonLink
                href="/projects"
                color="NEUTRAL"
                variant="outline"
                size="lg"
                shadow
              >
                {t.home.cta}
              </ButtonLink>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

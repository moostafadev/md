import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/custom/button";
import { getT } from "@/shared/i18n/dictionaries";

import type { HeroProps } from "../types";
import { HeroBackground } from "./HeroBackground";
import { HeroItem, HeroStagger, HeroTitle } from "./HeroMotion";
import { HeroVisual } from "./HeroVisual";

export function Hero({ locale }: HeroProps) {
  const t = getT(locale);

  return (
    <section className="relative isolate flex flex-1 flex-col overflow-hidden">
      <HeroBackground />

      <div className="container grid flex-1 items-center gap-12 pt-12 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-20 md:pb-28">
        <HeroStagger className="flex flex-col items-start gap-6">
          <HeroTitle
            text={t.home.title}
            highlight={t.home.titleHighlight}
            className="text-4xl font-bold leading-tight md:text-6xl md:leading-[1.15]"
          />

          <HeroItem>
            <p className="max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
              {t.home.description}
            </p>
          </HeroItem>

          <HeroItem className="flex flex-wrap gap-4 pe-1.5 pb-1.5">
            <ButtonLink href="/projects" color="MAIN" size="lg" shadow>
              {t.home.cta}

              <ArrowRight
                aria-hidden="true"
                className="size-4 rtl:rotate-180"
              />
            </ButtonLink>

            <ButtonLink
              href="/contact"
              color="NEUTRAL"
              variant="outline"
              size="lg"
              shadow
            >
              {t.common.getInTouch}
            </ButtonLink>
          </HeroItem>
        </HeroStagger>

        <HeroVisual
          labels={{
            fast: t.home.chipFast,
            seo: t.home.chipSeo,
            bilingual: t.home.chipBilingual,
            status: t.home.visualStatus,
          }}
        />
      </div>
    </section>
  );
}

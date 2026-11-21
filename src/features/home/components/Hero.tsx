import { ButtonLink } from "@/components/custom/button";
import { Logo } from "@/components/custom/logo";
import { getT } from "@/shared/i18n/dictionaries";

import type { HeroProps } from "../types";

export function Hero({ locale }: HeroProps) {
  const t = getT(locale);

  return (
    <section className="relative isolate flex flex-1 items-center overflow-hidden">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />

      <div className="container grid items-center gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div className="flex flex-col items-start gap-6">
          <span className="surface inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-2 bg-success" aria-hidden="true" />

            {t.home.availability}
          </span>

          <div className="flex flex-col gap-3">
            <p className="text-lg font-medium text-primary">
              {t.home.greeting}
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              {t.home.title}
            </h1>

            <p className="max-w-xl text-base text-muted-foreground md:text-lg">
              {t.home.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pe-1.5 pb-1.5">
            <ButtonLink href="/projects" color="MAIN" size="lg" shadow>
              {t.home.cta}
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
          </div>
        </div>

        <div
          aria-hidden="true"
          className="surface hidden aspect-square items-center justify-center md:flex"
        >
          <Logo size="xl" />
        </div>
      </div>
    </section>
  );
}

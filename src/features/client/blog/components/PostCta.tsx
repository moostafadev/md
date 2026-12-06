import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Reveal } from "@/components/custom/reveal";
import type { Locale } from "@/shared/i18n/config";

import type { BlogPostLabels } from "../content";

type PostCtaProps = {
  locale: Locale;
  labels: BlogPostLabels;
};

export function PostCta({ locale, labels }: PostCtaProps) {
  return (
    <section aria-labelledby="post-cta-heading">
      <Reveal>
        <Card className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8">
          <div className="flex max-w-xl flex-col gap-2 md:gap-3">
            <h2
              id="post-cta-heading"
              className="text-2xl font-bold leading-snug md:text-3xl"
            >
              {labels.ctaTitle}
            </h2>
            <p className="leading-7 text-muted-foreground">
              {labels.ctaDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pe-1.5 pb-1.5 md:gap-4">
            <ButtonLink
              href="/contact"
              locale={locale}
              color="MAIN"
              size="lg"
              shadow
            >
              {labels.ctaContact}
              <ArrowRight
                aria-hidden="true"
                className="size-4 rtl:rotate-180"
              />
            </ButtonLink>

            <ButtonLink
              href="/blog"
              locale={locale}
              color="NEUTRAL"
              variant="outline"
              size="lg"
              shadow
            >
              {labels.backToBlog}
            </ButtonLink>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}

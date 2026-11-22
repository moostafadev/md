import { Badge } from "@/components/custom/badge";
import { Tag } from "@/components/custom/tag";
import { getT } from "@/shared/i18n/dictionaries";

import type { AboutSectionProps } from "../types";
import { getExperienceSummary } from "../data";
import { AboutActions } from "./AboutActions";
import { FadeUp } from "./FadeUp";
import { HighlightedText } from "./HighlightedText";
import { ProfileWindow } from "./ProfileWindow";

export function AboutHero({ locale }: AboutSectionProps) {
  const t = getT(locale);

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-background to-transparent"
      />

      <div className="container grid items-center gap-12 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div className="flex flex-col items-start gap-6">
          <FadeUp delay={100}>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl md:leading-[1.15]">
              <HighlightedText
                text={t.about.heroTitle}
                highlight={t.about.heroHighlight}
              />
            </h1>
          </FadeUp>

          <FadeUp delay={200}>
            <Tag color="MAIN" variant="soft" size="md">
              {t.about.role}
            </Tag>
          </FadeUp>

          <FadeUp delay={300}>
            <p className="max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
              {getExperienceSummary(locale)}
            </p>
          </FadeUp>

          <FadeUp delay={400}>
            <AboutActions locale={locale} />
          </FadeUp>
        </div>

        <ProfileWindow />
      </div>
    </section>
  );
}

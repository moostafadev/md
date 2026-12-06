import { Reveal, getStaggerDelay } from "@/components/custom/reveal";

import { SECTION_IDS } from "../constants";
import type { BlogHeroProps } from "../types";
import { FeaturedPostCard } from "./FeaturedPostCard";
import { LatestPostsList } from "./LatestPostsList";

export function BlogHero({ featured, latest, locale, labels }: BlogHeroProps) {
  const hasLatest = latest.length > 0;

  return (
    <section
      id={SECTION_IDS.latest}
      aria-label={labels.heroLabel}
      className="grid scroll-mt-32 gap-4 md:scroll-mt-24 md:gap-6 lg:grid-cols-5"
    >
      <Reveal
        immediate
        className={`h-full ${hasLatest ? "lg:col-span-3" : "lg:col-span-5"}`}
      >
        <FeaturedPostCard post={featured} locale={locale} labels={labels} />
      </Reveal>

      {hasLatest && (
        <Reveal
          immediate
          delay={getStaggerDelay(1)}
          className="h-full lg:col-span-2"
        >
          <LatestPostsList posts={latest} locale={locale} labels={labels} />
        </Reveal>
      )}
    </section>
  );
}

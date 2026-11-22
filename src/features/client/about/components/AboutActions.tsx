import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/custom/button";
import { getT } from "@/shared/i18n/dictionaries";

import type { AboutSectionProps } from "../types";

export function AboutActions({ locale }: AboutSectionProps) {
  const t = getT(locale);

  return (
    <div className="flex flex-wrap gap-3 md:gap-4 pe-1.5 pb-1.5">
      <ButtonLink href="/contact" color="MAIN" size="lg" shadow>
        {t.common.getInTouch}
        <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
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
  );
}

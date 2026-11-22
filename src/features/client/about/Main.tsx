import { getT } from "@/shared/i18n/dictionaries";

import {
  AboutCta,
  AboutHero,
  ExperienceSection,
  PersonJsonLd,
  PrinciplesSection,
  SkillsSection,
  StatsStrip,
} from "./components";
import { ALL_SKILLS } from "./constants";
import type { AboutPageProps } from "./types";

export function AboutPage({ locale }: AboutPageProps) {
  const t = getT(locale);

  return (
    <main className="flex flex-1 flex-col">
      <PersonJsonLd
        name={t.common.copyrightName}
        jobTitle={t.about.role}
        description={t.about.description}
        knowsAbout={ALL_SKILLS}
      />

      <AboutHero locale={locale} />
      <StatsStrip locale={locale} />
      <PrinciplesSection locale={locale} />
      <SkillsSection locale={locale} />
      <ExperienceSection locale={locale} />
      <AboutCta locale={locale} />
    </main>
  );
}

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { getT } from "@/shared/i18n/dictionaries";

import { getSkillGroups } from "../data";
import type { AboutSectionProps } from "../types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection({ locale }: AboutSectionProps) {
  const t = getT(locale);
  const groups = getSkillGroups(locale);

  return (
    <section aria-labelledby="skills-heading" className="bg-accent">
      <div className="container flex flex-col gap-6 py-12 md:gap-8 md:py-16">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow={t.about.skillsEyebrow}
            title={t.about.skillsTitle}
            description={t.about.skillsDescription}
          />
        </Reveal>

        <div className="grid gap-3 md:gap-4 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.number} delay={index * 0.06} className="h-full">
              <Card
                as="article"
                className="flex h-full flex-col gap-3 md:gap-4 p-3 md:p-4"
              >
                <div className="flex items-center justify-between gap-2 md:gap-3">
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <Tag color="MAIN" variant="soft" size="xs">
                    {group.number}
                  </Tag>
                </div>

                <ul className="flex flex-wrap gap-1.5 md:gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tag variant="soft" color="NEUTRAL" size="sm">
                        {item}
                      </Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

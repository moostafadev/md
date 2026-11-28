import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { SECTION_TONE_CLASSES, WHY_ME_ICONS } from "../constants";
import { getWhyMeContent } from "../content";
import type { HomePageProps } from "../types";
import { SectionHeader } from "./SectionHeader";

export function WhyMe({ locale }: HomePageProps) {
  const content = getWhyMeContent(locale);

  return (
    <section
      id="why-me"
      aria-labelledby="why-me-heading"
      className={SECTION_TONE_CLASSES.default}
    >
      <div className="container flex flex-col gap-8 py-12 md:gap-10 md:py-16">
        <SectionHeader
          id="why-me-heading"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {content.items.map((item, index) => {
            const Icon = WHY_ME_ICONS[item.key];

            return (
              <li key={item.key} className="h-full">
                <Card
                  as="article"
                  className="flex h-full flex-col gap-4 p-5 md:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center border-2 border-edge bg-accent text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>

                    <Tag color="MAIN" variant="soft" size="xs">
                      {String(index + 1).padStart(2, "0")}
                    </Tag>
                  </div>

                  <h3 className="text-xl font-semibold">{item.title}</h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

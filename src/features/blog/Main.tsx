import { Accordion, AccordionItem } from "@/components/custom/accordion";
import { Badge } from "@/components/custom/badge";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/components/custom/PageHeading";
import { Tag } from "@/components/custom/tag";
import { getT } from "@/shared/i18n/dictionaries";

import type { BlogPageProps } from "./types";

export function BlogPage({ locale }: BlogPageProps) {
  const t = getT(locale);
  const topics = [
    t.blog.topicOne,
    t.blog.topicTwo,
    t.blog.topicThree,
  ];

  return (
    <main className="container flex flex-1 flex-col gap-10 py-12 md:gap-14 md:py-20">
      <PageHeading
        eyebrow={t.blog.eyebrow}
        title={t.blog.title}
        description={t.blog.description}
        breadcrumbs={[{ label: t.common.blog }]}
      />

      <Card className="flex flex-col gap-8 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <Badge tone="neutral" pulse={false} animate={false}>
            {t.blog.status}
          </Badge>
          <h2 className="text-2xl font-semibold">{t.blog.comingSoon}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {t.blog.statusDescription}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold">{t.blog.topicsTitle}</h3>
          <Accordion allowMultiple>
            {topics.map((topic, index) => (
              <AccordionItem
                key={topic}
                value={`topic-${index}`}
                trigger={
                  <span className="flex items-center gap-3 text-sm">
                    <Tag color="MAIN" variant="soft" size="xs">
                  0{index + 1}
                    </Tag>
                    <span>{topic}</span>
                  </span>
                }
              >
                <p className="px-4 py-3 text-sm leading-7 text-muted-foreground">
                  {topic}
                </p>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Card>
    </main>
  );
}

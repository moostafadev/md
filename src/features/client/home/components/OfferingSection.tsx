import Image from "next/image";

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { SECTION_TONE_CLASSES } from "../constants";
import type { OfferingSectionProps } from "../types";

export function OfferingSection({
  id,
  eyebrow,
  title,
  description,
  items,
  gridClassName,
  tone = "default",
}: OfferingSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={SECTION_TONE_CLASSES[tone]}
    >
      <div className="container flex flex-col gap-8 py-12 md:gap-10 md:py-16">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h2 id={headingId} className="text-3xl font-bold md:text-4xl">
            {title}
          </h2>
          <p className="leading-7 text-muted-foreground">{description}</p>
        </div>

        <div className={`grid gap-5 ${gridClassName}`}>
          {items.map((item) => (
            <Card
              key={item.number}
              as="article"
              className="flex h-full flex-col gap-4 p-5 md:p-6"
            >
              {item.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-(--edge) bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1280px) 22rem, (min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <Tag color="MAIN" variant="soft" size="xs" className="w-fit">
                {item.number}
              </Tag>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

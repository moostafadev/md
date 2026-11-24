import Image from "next/image";
import { ExternalLink } from "lucide-react";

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
              {item.images && item.images.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <div className="relative aspect-16/10 w-full overflow-hidden border-2 border-edge bg-secondary">
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1280px) 22rem, (min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {item.images.length > 1 && (
                    <div className="grid grid-cols-5 gap-2">
                      {item.images.slice(1).map((image, index) => (
                        <div
                          key={image}
                          className="relative aspect-square overflow-hidden border border-edge bg-secondary"
                        >
                          <Image
                            src={image}
                            alt={`${item.title} ${index + 2}`}
                            fill
                            sizes="(min-width: 1280px) 4rem, 15vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : item.image ? (
                <div className="relative aspect-16/10 w-full overflow-hidden border-2 border-edge bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1280px) 22rem, (min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <Tag color="MAIN" variant="soft" size="xs" className="w-fit">
                {item.number}
              </Tag>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
              {item.previewUrl && item.previewLabel && (
                <a
                  href={item.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline"
                >
                  {item.previewLabel}
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

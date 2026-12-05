import Image from "next/image";
import { ExternalLink } from "lucide-react";

import { Card } from "@/components/custom/card";
import { Reveal, getStaggerDelay } from "@/components/custom/reveal";

import { SECTION_TONE_CLASSES } from "../constants";
import type { OfferingItem, OfferingSectionProps } from "../types";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { NumberBadge } from "./NumberBadge";
import { SectionHeader } from "./SectionHeader";
import { SoonOverlay } from "./SoonOverlay";

const MAIN_SIZES = "(min-width: 1280px) 22rem, (min-width: 768px) 45vw, 100vw";

function getImages(item: OfferingItem) {
  if (item.images && item.images.length > 0) return item.images;

  return item.image ? [item.image] : [];
}

export function OfferingSection({
  id,
  eyebrow,
  title,
  titleHighlight,
  description,
  items,
  gridClassName,
  tone = "default",
  placeholderIcon,
}: OfferingSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={SECTION_TONE_CLASSES[tone]}
    >
      <div className="container flex flex-col gap-8 py-12 md:gap-10 md:py-16">
        <SectionHeader
          id={headingId}
          eyebrow={eyebrow}
          title={title}
          titleHighlight={titleHighlight}
          description={description}
        />

        <div className={`grid gap-5 ${gridClassName}`}>
          {items.map((item, itemIndex) => {
            const [cover, ...thumbs] = getImages(item);
            const showMedia = Boolean(cover) || Boolean(placeholderIcon);

            return (
              <Reveal
                key={item.number}
                delay={getStaggerDelay(itemIndex)}
                className="h-full"
              >
                <Card
                  as="article"
                  className={`flex h-full flex-col gap-4 p-5 md:p-6 ${
                    item.soon ? "border-dashed" : ""
                  }`}
                >
                  {showMedia ? (
                    <div className="flex flex-col gap-2">
                      <div className="relative aspect-16/10 w-full overflow-hidden border-2 border-edge bg-secondary">
                        {cover ? (
                          <Image
                            src={cover}
                            alt={item.title}
                            fill
                            sizes={MAIN_SIZES}
                            className={`object-cover ${
                              item.soon ? "grayscale" : ""
                            }`}
                          />
                        ) : (
                          placeholderIcon && (
                            <MediaPlaceholder
                              Icon={placeholderIcon}
                              faded={item.soon}
                            />
                          )
                        )}

                        {item.soon && item.soonLabel && (
                          <SoonOverlay
                            label={item.soonLabel}
                            dimmed={Boolean(cover)}
                          />
                        )}
                      </div>

                      {thumbs.length > 0 && (
                        <div className="grid grid-cols-5 gap-2">
                          {thumbs.map((image, index) => (
                            <div
                              key={image}
                              className="relative aspect-square overflow-hidden border border-edge bg-secondary"
                            >
                              <Image
                                src={image}
                                alt={`${item.title} ${index + 2}`}
                                fill
                                sizes="(min-width: 1280px) 4rem, 15vw"
                                className={`object-cover ${
                                  item.soon ? "grayscale" : ""
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : null}

                  <div className="w-fit pe-1 pb-1">
                    <NumberBadge value={item.number} soon={item.soon} />
                  </div>

                  <h3 className="text-xl font-semibold">{item.title}</h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>

                  {item.soon && item.soonNote && (
                    <p className="mt-auto flex items-center gap-2 border-t border-dashed border-border pt-4 text-sm font-semibold text-primary">
                      <span
                        aria-hidden="true"
                        className="size-2 animate-pulse bg-primary motion-reduce:animate-none"
                      />
                      {item.soonNote}
                    </p>
                  )}

                  {!item.soon && item.previewUrl && item.previewLabel && (
                    <a
                      href={item.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex w-fit items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline"
                    >
                      {item.previewLabel}
                      <ExternalLink aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

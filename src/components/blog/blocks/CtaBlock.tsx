import { ArrowRight } from "lucide-react";

import { ButtonLink, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function CtaBlock({ block }: { block: BlockOf<"cta"> }) {
  const internal = block.url.startsWith("/");

  return (
    <Card className="flex flex-col gap-3 bg-accent p-4 md:p-6">
      <h3 className="text-xl font-bold md:text-2xl">
        <InlineText text={block.title} />
      </h3>
      {block.text && (
        <p className="leading-7 text-muted-foreground">
          <InlineText text={block.text} />
        </p>
      )}
      <div className="pe-1.5 pb-1.5">
        {internal ? (
          <ButtonLink href={block.url} color="MAIN" shadow>
            {block.label}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </ButtonLink>
        ) : (
          <a
            href={block.url}
            target={block.url.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className={getButtonClassName({ color: "MAIN", shadow: true })}
          >
            {block.label}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </a>
        )}
      </div>
    </Card>
  );
}

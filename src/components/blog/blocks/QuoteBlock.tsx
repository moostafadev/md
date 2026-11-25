import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function QuoteBlock({ block }: { block: BlockOf<"quote"> }) {
  return (
    <blockquote className="flex flex-col gap-2 border-s-4 border-primary bg-accent/50 p-4 md:p-5">
      <p className="text-lg leading-8 font-medium">
        <InlineText text={block.text} />
      </p>
      {block.cite && (
        <footer className="text-sm text-muted-foreground">
          <InlineText text={block.cite} />
        </footer>
      )}
    </blockquote>
  );
}

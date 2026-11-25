import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function ParagraphBlock({ block }: { block: BlockOf<"paragraph"> }) {
  return (
    <p className="leading-8 text-foreground/90">
      <InlineText text={block.text} />
    </p>
  );
}

import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

const STYLES = {
  2: "mt-4 text-2xl font-bold md:text-3xl",
  3: "mt-2 text-xl font-semibold md:text-2xl",
  4: "text-lg font-semibold",
} as const;

export function HeadingBlock({
  block,
  id,
}: {
  block: BlockOf<"heading">;
  id?: string;
}) {
  const Tag = `h${block.level}` as const;

  return (
    <Tag id={id} className={`scroll-mt-24 leading-snug ${STYLES[block.level]}`}>
      <InlineText text={block.text} />
    </Tag>
  );
}

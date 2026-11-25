import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function ListBlock({ block }: { block: BlockOf<"list"> }) {
  const Tag = block.ordered ? "ol" : "ul";

  return (
    <Tag
      className={`flex flex-col gap-2 ps-6 leading-8 marker:font-semibold marker:text-primary ${
        block.ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {block.items.map((item, index) => (
        <li key={index}>
          <InlineText text={item} />
        </li>
      ))}
    </Tag>
  );
}

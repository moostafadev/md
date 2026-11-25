import type { Block } from "@/shared/blog/blocks";
import { buildToc } from "@/shared/blog/toc";
import type { Locale } from "@/shared/i18n/config";

import { BlockRenderer } from "./blocks/BlockRenderer";
import { getContentLabels } from "./labels";

type BlogContentProps = {
  blocks: Block[];
  locale: Locale;
};

export function BlogContent({ blocks, locale }: BlogContentProps) {
  const headingIds = new Map(
    buildToc(blocks).map((item) => [item.blockId, item.id]),
  );
  const labels = getContentLabels(locale);

  return (
    <div className="flex min-w-0 flex-col gap-3 md:gap-4 text-base">
      {blocks.map((block) => (
        <BlockRenderer
          key={block.id}
          block={block}
          headingId={headingIds.get(block.id)}
          labels={labels}
        />
      ))}
    </div>
  );
}

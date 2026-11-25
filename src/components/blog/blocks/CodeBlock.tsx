import type { BlockOf } from "@/shared/blog/blocks";

import type { ContentLabels } from "../labels";
import CopyButton from "./CopyButton";

export function CodeBlock({
  block,
  labels,
}: {
  block: BlockOf<"code">;
  labels: ContentLabels;
}) {
  return (
    <figure
      dir="ltr"
      className="overflow-hidden border-2 border-edge bg-secondary"
    >
      <figcaption className="flex items-center justify-between gap-3 border-b-2 border-edge px-3 py-1.5">
        <span className="truncate font-mono text-xs text-muted-foreground">
          {block.filename || block.language}
        </span>
        <CopyButton text={block.code} labels={labels} />
      </figcaption>
      <pre className="overflow-x-auto p-4 text-left font-mono text-sm leading-7">
        <code>{block.code}</code>
      </pre>
    </figure>
  );
}

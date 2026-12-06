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
      className="min-w-0 max-w-full overflow-hidden border-2 border-edge bg-secondary"
    >
      <figcaption className="flex min-w-0 items-center justify-between gap-3 border-b-2 border-edge px-3 py-1.5">
        <span
          tabIndex={0}
          className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-0.5 font-mono text-xs text-muted-foreground [scrollbar-width:thin]"
        >
          {block.filename || block.language}
        </span>
        <span className="shrink-0">
          <CopyButton text={block.code} labels={labels} />
        </span>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-left font-mono text-sm leading-7">
        <code>{block.code}</code>
      </pre>
    </figure>
  );
}

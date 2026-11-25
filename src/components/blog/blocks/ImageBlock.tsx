import Image from "next/image";

import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function ImageBlock({ block }: { block: BlockOf<"image"> }) {
  return (
    <figure className="flex flex-col gap-2">
      <Image
        src={block.url}
        alt={block.alt || block.caption}
        width={block.width || 1600}
        height={block.height || 900}
        sizes="(min-width: 768px) 48rem, 100vw"
        className="h-auto w-full border-2 border-edge bg-secondary"
      />
      {block.caption && (
        <figcaption className="text-center text-sm text-muted-foreground">
          <InlineText text={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}

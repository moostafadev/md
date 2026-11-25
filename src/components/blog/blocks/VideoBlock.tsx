import type { BlockOf } from "@/shared/blog/blocks";
import { getYoutubeId } from "@/shared/blog/video";

import { InlineText } from "../InlineText";

export function VideoBlock({ block }: { block: BlockOf<"video"> }) {
  const id = getYoutubeId(block.url);

  if (!id) return null;

  return (
    <figure className="flex flex-col gap-2">
      <div className="aspect-video overflow-hidden border-2 border-edge bg-secondary">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={block.caption || "YouTube video"}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="size-full"
        />
      </div>
      {block.caption && (
        <figcaption className="text-center text-sm text-muted-foreground">
          <InlineText text={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}

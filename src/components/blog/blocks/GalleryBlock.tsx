import Image from "next/image";

import type { BlockOf } from "@/shared/blog/blocks";

export function GalleryBlock({ block }: { block: BlockOf<"gallery"> }) {
  return (
    <ul
      className={`grid grid-cols-1 gap-3 ${
        block.columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {block.images.map((image) => (
        <li key={image.publicId || image.url}>
          <Image
            src={image.url}
            alt={image.alt}
            width={image.width || 1600}
            height={image.height || 900}
            sizes="(min-width: 768px) 24rem, 100vw"
            className="h-auto w-full border-2 border-edge bg-secondary"
          />
        </li>
      ))}
    </ul>
  );
}

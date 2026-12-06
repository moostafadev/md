import { Reveal, getStaggerDelay } from "@/components/custom/reveal";

import { getBentoBlocks, getBentoSlot } from "../lib";
import type { BentoGridProps } from "../types";
import { PostCard } from "./PostCard";

export function BentoGrid({ posts, locale, headingAs = "h3" }: BentoGridProps) {
  return (
    <div className="flex flex-col gap-4 md:gap-5">
      {getBentoBlocks(posts).map((block) => (
        <div
          key={block.key}
          className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-6"
        >
          {block.posts.map((post, index) => {
            const slot = getBentoSlot(block, index);

            return (
              <Reveal
                key={post.id}
                delay={getStaggerDelay(index)}
                className={`h-full ${slot.grid}`}
              >
                <PostCard
                  post={post}
                  locale={locale}
                  headingAs={headingAs}
                  size={slot.size}
                />
              </Reveal>
            );
          })}
        </div>
      ))}
    </div>
  );
}

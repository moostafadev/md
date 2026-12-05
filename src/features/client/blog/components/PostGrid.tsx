import { Reveal, getStaggerDelay } from "@/components/custom/reveal";

import type { PostGridProps } from "../types";
import { PostCard } from "./PostCard";

type PostGridRevealProps = PostGridProps & {
  eager?: boolean;
};

export function PostGrid({
  posts,
  locale,
  headingAs = "h3",
  eager = false,
}: PostGridRevealProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
      {posts.map((post, index) => (
        <Reveal
          key={post.id}
          immediate={eager && index < 3}
          delay={getStaggerDelay(index)}
          className="h-full"
        >
          <PostCard post={post} locale={locale} headingAs={headingAs} />
        </Reveal>
      ))}
    </div>
  );
}

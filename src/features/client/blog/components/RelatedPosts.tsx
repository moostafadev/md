import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { getRelatedPosts } from "@/server/blog/queries";

import { getBlogPostLabels } from "../content";
import type { RelatedPostsProps } from "../types";
import { PostCard } from "./PostCard";

export async function RelatedPosts({ locale, postId }: RelatedPostsProps) {
  const posts = await getRelatedPosts(locale, postId);

  if (posts.length === 0) return null;

  const labels = getBlogPostLabels(locale);

  return (
    <section
      aria-labelledby="related-heading"
      className="flex flex-col gap-4 border-t border-border pt-6 md:gap-6 md:pt-8"
    >
      <div className="flex max-w-2xl flex-col gap-1.5">
        <p className="text-sm font-semibold text-primary">
          {labels.relatedEyebrow}
        </p>
        <h2 id="related-heading" className="text-3xl font-bold md:text-4xl">
          {labels.relatedTitle}
        </h2>
        <p className="leading-7 text-muted-foreground">
          {labels.relatedDescription}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {posts.map((post, index) => (
          <Reveal
            key={post.id}
            delay={getStaggerDelay(index)}
            className="h-full"
          >
            <PostCard post={post} locale={locale} headingAs="h3" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

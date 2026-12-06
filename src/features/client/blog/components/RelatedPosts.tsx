import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { getRelatedPosts } from "@/server/blog/queries";

import { getBlogPostLabels } from "../content";
import type { RelatedPostsProps } from "../types";
import { BlogSection } from "./BlogSection";
import { PostCard } from "./PostCard";

export async function RelatedPosts({ locale, postId }: RelatedPostsProps) {
  const posts = await getRelatedPosts(locale, postId);

  if (posts.length === 0) return null;

  const labels = getBlogPostLabels(locale);

  return (
    <BlogSection
      id="related"
      eyebrow={labels.relatedEyebrow}
      title={labels.relatedTitle}
      description={labels.relatedDescription}
    >
      <div className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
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
    </BlogSection>
  );
}

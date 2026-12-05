import { ButtonLink } from "@/components/custom/button";
import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { PostCard } from "@/features/client/blog/components/PostCard";
import { getPublicPosts } from "@/server/blog/queries";

import { LATEST_POSTS_COUNT, SECTION_TONE_CLASSES } from "../constants";
import { getLatestPostsContent } from "../content";
import type { HomePageProps } from "../types";
import { SectionHeader } from "./SectionHeader";

export async function LatestPosts({ locale }: HomePageProps) {
  const content = getLatestPostsContent(locale);
  const posts = (await getPublicPosts(locale)).slice(0, LATEST_POSTS_COUNT);

  if (posts.length === 0) return null;

  return (
    <section
      id="latest-posts"
      aria-labelledby="latest-posts-heading"
      className={SECTION_TONE_CLASSES.default}
    >
      <div className="container flex flex-col gap-8 py-12 md:gap-10 md:py-16">
        <SectionHeader
          id="latest-posts-heading"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          action={
            <ButtonLink
              href="/blog"
              color="MAIN"
              variant="link"
              size="md"
              className="w-fit"
            >
              {content.viewAll}
            </ButtonLink>
          }
        />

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
      </div>
    </section>
  );
}

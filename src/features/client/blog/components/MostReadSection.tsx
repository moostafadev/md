import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { getMostReadPosts } from "@/server/blog/listing";

import { MOST_READ_COUNT, MOST_READ_STYLES, SECTION_IDS } from "../constants";
import type { MostReadSectionProps } from "../types";
import { BlogSection } from "./BlogSection";
import { PostCard } from "./PostCard";

export async function MostReadSection({
  locale,
  labels,
}: MostReadSectionProps) {
  const posts = await getMostReadPosts(locale, MOST_READ_COUNT);

  if (posts.length === 0) return null;

  return (
    <BlogSection
      id={SECTION_IDS.mostRead}
      eyebrow={labels.mostReadEyebrow}
      title={labels.mostReadTitle}
      description={labels.mostReadDescription}
    >
      <ol className={MOST_READ_STYLES.list}>
        {posts.map((post, index) => {
          const isTop = index === 0;

          return (
            <li
              key={post.id}
              className={`h-full ${MOST_READ_STYLES.item} ${isTop ? MOST_READ_STYLES.top : ""}`}
            >
              <Reveal delay={getStaggerDelay(index)} className="h-full">
                <PostCard
                  post={post}
                  locale={locale}
                  headingAs="h3"
                  size={isTop ? "wideTablet" : "default"}
                  rank={index + 1}
                />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </BlogSection>
  );
}

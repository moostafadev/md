import { Reveal, getStaggerDelay } from "@/components/custom/reveal";
import { Tag } from "@/components/custom/tag";
import { getMostReadPosts } from "@/server/blog/listing";

import { MOST_READ_COUNT, SECTION_IDS } from "../constants";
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
      <ol className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {posts.map((post, index) => (
          <li key={post.id} className="h-full">
            <Reveal delay={getStaggerDelay(index)} className="relative h-full">
              <PostCard
                post={post}
                locale={locale}
                headingAs="h3"
                priority={index === 0}
              />

              <span aria-hidden="true" className="absolute start-3 top-3">
                <Tag color="MAIN" variant="solid" size="sm">
                  {String(index + 1).padStart(2, "0")}
                </Tag>
              </span>
            </Reveal>
          </li>
        ))}
      </ol>
    </BlogSection>
  );
}

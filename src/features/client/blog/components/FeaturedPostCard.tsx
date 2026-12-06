import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { LocaleLink } from "@/shared/i18n/navigation";

import type { FeaturedPostCardProps } from "../types";
import { CoverBadge } from "./CoverBadge";
import { PostCoverImage } from "./PostCoverImage";
import { PostMeta } from "./PostMeta";

export function FeaturedPostCard({
  post,
  locale,
  labels,
}: FeaturedPostCardProps) {
  return (
    <Card
      as="article"
      shadow
      className="group relative flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[1200/630] overflow-hidden border-b-2 border-edge bg-secondary">
        <PostCoverImage
          cover={post.cover}
          title={post.title}
          poster={post.poster}
          locale={locale}
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
        />

        <span className="absolute start-3 top-3 md:start-4 md:top-4">
          <CoverBadge>
            {post.featured ? labels.featuredBadge : labels.latestBadge}
          </CoverBadge>
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 md:gap-4 md:p-6">
        {post.category && (
          <Tag color="MAIN" variant="soft" size="sm">
            {post.category.title}
          </Tag>
        )}

        <LocaleLink
          href={`/blog/${post.slug}`}
          locale={locale}
          className="after:absolute after:inset-0"
        >
          <h2 className="line-clamp-3 text-2xl leading-tight font-bold group-hover:text-primary md:text-3xl">
            {post.title}
          </h2>
        </LocaleLink>

        <p className="line-clamp-2 leading-8 text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-2">
          <PostMeta
            locale={locale}
            publishedAt={post.publishedAt}
            readingMinutes={post.readingMinutes}
          />
        </div>
      </div>
    </Card>
  );
}

import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { LocaleLink } from "@/shared/i18n/navigation";

import { CARD_STYLES } from "../constants";
import type { FeaturedPostCardProps } from "../types";
import { CardFooter } from "./CardFooter";
import { CardMedia } from "./CardMedia";
import { CoverBadge } from "./CoverBadge";
import { HoverScope } from "./HoverScope";
import { PostCoverImage } from "./PostCoverImage";

export function FeaturedPostCard({
  post,
  locale,
  labels,
}: FeaturedPostCardProps) {
  return (
    <HoverScope className="h-full">
      <Card as="article" shadow className={CARD_STYLES.root}>
        <div className="relative aspect-[1200/630] overflow-hidden border-b-2 border-edge bg-secondary">
          <CardMedia>
            <PostCoverImage
              cover={post.cover}
              title={post.title}
              poster={post.poster}
              locale={locale}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </CardMedia>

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
            className={CARD_STYLES.link}
          >
            <h2 className="line-clamp-3 text-2xl leading-tight font-bold group-hover:text-primary md:text-3xl">
              {post.title}
            </h2>
          </LocaleLink>

          <p className="line-clamp-2 leading-8 text-muted-foreground">
            {post.excerpt}
          </p>

          <CardFooter post={post} locale={locale} className="mt-auto" />
        </div>
      </Card>
    </HoverScope>
  );
}

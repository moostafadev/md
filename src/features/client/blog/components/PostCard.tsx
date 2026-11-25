import { Card } from "@/components/custom/card";
import { LoadingImage } from "@/components/custom/loading-image";
import { Tag } from "@/components/custom/tag";
import { LocaleLink } from "@/shared/i18n/navigation";

import type { PostCardProps } from "../types";
import { PostMeta } from "./PostMeta";

export function PostCard({
  post,
  locale,
  headingAs: Heading = "h2",
  priority = false,
}: PostCardProps) {
  return (
    <Card as="article" shadow className="flex h-full flex-col overflow-hidden">
      {post.cover ? (
        <div className="relative aspect-video overflow-hidden border-b-2 border-edge">
          <LoadingImage
            src={post.cover.url}
            alt={post.title}
            fill
            placeholder="empty"
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="aspect-video border-b-2 border-edge bg-secondary/50"
        />
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.category && (
          <Tag color="MAIN" variant="soft" size="xs">
            {post.category.title}
          </Tag>
        )}

        <LocaleLink
          href={`/blog/${post.slug}`}
          locale={locale}
          className="group"
        >
          <Heading className="text-xl font-semibold group-hover:text-primary">
            {post.title}
          </Heading>
        </LocaleLink>

        <p className="line-clamp-3 text-sm leading-7 text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-2 text-xs">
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

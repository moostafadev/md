import { LocaleLink } from "@/shared/i18n/navigation";

import { CARD_STYLES } from "../constants";
import type { PostListItemProps } from "../types";
import { CardMedia } from "./CardMedia";
import { HoverScope } from "./HoverScope";
import { PostCoverImage } from "./PostCoverImage";
import { PostMeta } from "./PostMeta";

export function PostListItem({
  post,
  locale,
  headingAs: Heading = "h3",
}: PostListItemProps) {
  return (
    <HoverScope
      as="article"
      className="group relative flex w-full items-center gap-3 p-4"
    >
      <div className="relative aspect-[1200/630] w-28 shrink-0 overflow-hidden border-2 border-edge bg-secondary sm:w-36 lg:w-32 xl:w-40">
        <CardMedia>
          <PostCoverImage
            cover={post.cover}
            title={post.title}
            poster={post.poster}
            locale={locale}
            sizes="160px"
          />
        </CardMedia>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <LocaleLink
          href={`/blog/${post.slug}`}
          locale={locale}
          className={CARD_STYLES.link}
        >
          <Heading className="line-clamp-2 text-base font-semibold group-hover:text-primary">
            {post.title}
          </Heading>
        </LocaleLink>

        <PostMeta
          locale={locale}
          publishedAt={post.publishedAt}
          readingMinutes={post.readingMinutes}
        />
      </div>
    </HoverScope>
  );
}

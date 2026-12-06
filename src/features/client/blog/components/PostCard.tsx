import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { LocaleLink } from "@/shared/i18n/navigation";

import { CARD_SIZE_STYLES, CARD_STYLES } from "../constants";
import type { PostCardProps } from "../types";
import { CardFooter } from "./CardFooter";
import { CardMedia } from "./CardMedia";
import { HoverScope } from "./HoverScope";
import { PostCoverImage } from "./PostCoverImage";
import { RankBadge } from "./RankBadge";

export function PostCard({
  post,
  locale,
  headingAs: Heading = "h2",
  priority = false,
  size = "default",
  rank,
}: PostCardProps) {
  const styles = CARD_SIZE_STYLES[size];

  return (
    <HoverScope className="h-full">
      <Card
        as="article"
        shadow
        className={`${CARD_STYLES.root} ${styles.card}`}
      >
        <div className={`border-b-2 border-edge bg-secondary ${styles.cover}`}>
          <div className="relative aspect-[1200/630] overflow-hidden">
            <CardMedia>
              <PostCoverImage
                cover={post.cover}
                title={post.title}
                poster={post.poster}
                locale={locale}
                priority={priority}
                sizes={styles.sizes}
              />
            </CardMedia>

            {rank !== undefined && <RankBadge rank={rank} />}
          </div>
        </div>

        <div className={`flex flex-col ${styles.body}`}>
          {post.category && (
            <Tag color="MAIN" variant="soft" size="xs">
              {post.category.title}
            </Tag>
          )}

          <LocaleLink
            href={`/blog/${post.slug}`}
            locale={locale}
            className={CARD_STYLES.link}
          >
            <Heading
              className={`font-semibold group-hover:text-primary ${styles.title}`}
            >
              {post.title}
            </Heading>
          </LocaleLink>

          <p className={`leading-7 text-muted-foreground ${styles.excerpt}`}>
            {post.excerpt}
          </p>

          <CardFooter post={post} locale={locale} className={styles.footer} />
        </div>
      </Card>
    </HoverScope>
  );
}

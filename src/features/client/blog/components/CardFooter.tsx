import { CARD_STYLES } from "../constants";
import type { CardFooterProps } from "../types";
import { CardArrow } from "./CardArrow";
import { PostMeta } from "./PostMeta";

export function CardFooter({ post, locale, className = "" }: CardFooterProps) {
  return (
    <div className={`${CARD_STYLES.footer} ${className}`}>
      <PostMeta
        locale={locale}
        publishedAt={post.publishedAt}
        readingMinutes={post.readingMinutes}
      />

      <CardArrow />
    </div>
  );
}

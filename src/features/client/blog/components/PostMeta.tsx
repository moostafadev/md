import { formatPostDate } from "@/shared/blog/format";
import { getT } from "@/shared/i18n/dictionaries";

import type { PostMetaProps } from "../types";

export function PostMeta({
  locale,
  publishedAt,
  readingMinutes,
}: PostMetaProps) {
  const t = getT(locale);

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
      <time dateTime={publishedAt}>{formatPostDate(publishedAt, locale)}</time>
      <span aria-hidden="true">-</span>
      <span>
        {readingMinutes} {t.blog.minutes}
      </span>
    </div>
  );
}

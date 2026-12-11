import Link from "next/link";

import { Card } from "@/components/custom/card";

import { HOME_CONTENT } from "../content";
import { formatDuration, formatNumber, getPostEditHref } from "../lib";
import type { TopReadPostsProps } from "../types";

export function TopReadPosts({ posts }: TopReadPostsProps) {
  const content = HOME_CONTENT.readers;
  const units = HOME_CONTENT.units;
  const max = Math.max(1, ...posts.map((post) => post.seconds));

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-base font-semibold sm:text-lg">{content.title}</h2>
        <p className="text-sm text-muted-foreground">{content.description}</p>
      </header>

      {posts.length === 0 ? (
        <p className="text-sm text-muted-foreground">{content.empty}</p>
      ) : (
        <ol className="flex min-w-0 flex-col gap-3">
          {posts.map((post, index) => (
            <li key={post.postId} className="flex min-w-0 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="shrink-0 tabular-nums text-muted-foreground"
                  >
                    {formatNumber(index + 1)}
                  </span>

                  <Link
                    href={getPostEditHref(post.postId)}
                    title={post.title}
                    className="truncate font-medium hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </span>

                <span className="shrink-0 tabular-nums text-muted-foreground">
                  {formatDuration(post.seconds)}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="block h-1.5 w-full bg-secondary"
              >
                <span
                  className="block h-full bg-primary"
                  style={{ width: `${(post.seconds / max) * 100}%` }}
                />
              </span>

              <p className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                <span>
                  {content.average}: {formatDuration(post.averageSeconds)}
                </span>
                <span>
                  {formatNumber(post.sessions)} {units.readSessions}
                </span>
              </p>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

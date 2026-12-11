import Link from "next/link";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import type { COLOR } from "@/constants/types";
import type { PipelinePost } from "@/server/analytics/content-types";

import { HOME_CONTENT } from "../content";
import {
  formatDateTime,
  formatNumber,
  formatRelative,
  getNewPostHref,
  getPostEditHref,
} from "../lib";
import type { ContentPipelineProps } from "../types";

type Column = {
  key: string;
  title: string;
  color: COLOR;
  count: number;
  posts: PipelinePost[];
  empty: string;
  dateLabel: string;
  formatDate: (value: string) => string;
};

export function ContentPipeline({ pipeline }: ContentPipelineProps) {
  const content = HOME_CONTENT.pipeline;

  const columns: Column[] = [
    {
      key: "scheduled",
      title: content.scheduled,
      color: "INFO",
      count: pipeline.scheduledCount,
      posts: pipeline.scheduled,
      empty: content.emptyScheduled,
      dateLabel: content.publishAt,
      formatDate: formatDateTime,
    },
    {
      key: "drafts",
      title: content.drafts,
      color: "WARNING",
      count: pipeline.draftCount,
      posts: pipeline.drafts,
      empty: content.emptyDrafts,
      dateLabel: content.updated,
      formatDate: formatRelative,
    },
  ];

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold sm:text-xl">{content.title}</h2>

        <Link
          href={getNewPostHref()}
          className={getButtonClassName({
            color: "MAIN",
            variant: "outline",
            size: "sm",
          })}
        >
          {content.newPost}
        </Link>
      </header>

      <div className="grid min-w-0 gap-3 md:grid-cols-2 md:gap-4">
        {columns.map((column) => {
          const hidden = column.count - column.posts.length;

          return (
            <section
              key={column.key}
              className="flex min-w-0 flex-col gap-2 border-2 border-border p-3"
            >
              <header className="flex items-center justify-between gap-2">
                <h3 className="font-semibold">{column.title}</h3>
                <Tag size="sm" color={column.color}>
                  {formatNumber(column.count)}
                </Tag>
              </header>

              {column.posts.length === 0 ? (
                <p className="text-sm text-muted-foreground">{column.empty}</p>
              ) : (
                <ul className="flex min-w-0 flex-col gap-2">
                  {column.posts.map((post) => (
                    <li key={post.id} className="flex min-w-0 flex-col gap-0.5">
                      <Link
                        href={getPostEditHref(post.id)}
                        title={post.title}
                        className="truncate text-sm font-medium hover:text-primary"
                      >
                        {post.title}
                      </Link>

                      <span className="text-xs text-muted-foreground">
                        {column.dateLabel}:{" "}
                        {post.date
                          ? column.formatDate(post.date)
                          : content.noDate}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {hidden > 0 ? (
                <p className="text-xs text-muted-foreground">
                  {content.more.replace("{count}", formatNumber(hidden))}
                </p>
              ) : null}
            </section>
          );
        })}
      </div>
    </Card>
  );
}

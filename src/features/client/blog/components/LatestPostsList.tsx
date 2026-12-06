import { Card } from "@/components/custom/card";

import type { LatestPostsListProps } from "../types";
import { PostListItem } from "./PostListItem";

export function LatestPostsList({
  posts,
  locale,
  labels,
}: LatestPostsListProps) {
  return (
    <Card className="flex h-full flex-col">
      <header className="flex flex-col gap-0.5 border-b-2 border-edge p-4">
        <p className="text-sm font-semibold text-primary">
          {labels.latestEyebrow}
        </p>
        <h2 className="text-xl font-bold">{labels.latestTitle}</h2>
      </header>

      <ol className="flex flex-1 flex-col divide-y divide-border">
        {posts.map((post) => (
          <li key={post.id} className="flex flex-1 lg:max-h-40">
            <PostListItem post={post} locale={locale} />
          </li>
        ))}
      </ol>
    </Card>
  );
}

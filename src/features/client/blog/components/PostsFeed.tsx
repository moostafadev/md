"use client";

import { useState, useTransition } from "react";
import { m } from "motion/react";

import { Button } from "@/components/custom/button";
import { MotionScope } from "@/components/custom/motion-scope";

import { loadPostsAction } from "../actions";
import { ERROR_MOTION } from "../motion";
import type { PostsFeedProps } from "../types";
import { BentoGrid } from "./BentoGrid";

export function PostsFeed({
  locale,
  categorySlug,
  initial,
  labels,
}: PostsFeedProps) {
  const [posts, setPosts] = useState(initial.posts);
  const [hasMore, setHasMore] = useState(initial.hasMore);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleLoadMore = () => {
    setFailed(false);

    startTransition(async () => {
      const result = await loadPostsAction(locale, categorySlug, posts.length);

      if (!result.ok) {
        setFailed(true);

        return;
      }

      setPosts((current) => {
        const seen = new Set(current.map((post) => post.id));

        return [
          ...current,
          ...result.posts.filter((post) => !seen.has(post.id)),
        ];
      });
      setHasMore(result.hasMore);
    });
  };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <BentoGrid posts={posts} locale={locale} />

      {failed && (
        <MotionScope>
          <m.p {...ERROR_MOTION} role="alert" className="text-sm text-danger">
            {labels.loadFailed}
          </m.p>
        </MotionScope>
      )}

      {hasMore && (
        <div className="flex justify-center pe-1.5 pb-1.5">
          <Button
            color="MAIN"
            variant="outline"
            size="lg"
            shadow
            loading={pending}
            onClick={handleLoadMore}
          >
            {labels.loadMore}
          </Button>
        </div>
      )}
    </div>
  );
}

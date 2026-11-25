"use client";

import { useOptimistic, useTransition } from "react";

import { useToast } from "@/providers/toast";

import { setPostFeaturedAction, setPostPublishedAction } from "../actions";
import { applyPostChange } from "../lib";
import type {
  OptimisticAction,
  PostActionResult,
  PostsListProps,
} from "../types";
import { PostItem } from "./PostItem";

export function PostsList({ posts }: PostsListProps) {
  const { toast } = useToast();
  const [items, applyChange] = useOptimistic(posts, applyPostChange);
  const [pending, startTransition] = useTransition();

  const run = (
    change: OptimisticAction,
    request: () => Promise<PostActionResult>,
  ) => {
    startTransition(async () => {
      applyChange(change);

      const result = await request();

      if (!result.ok) toast.error(result.message);
    });
  };

  return (
    <ul className="flex flex-col gap-3 md:gap-4">
      {items.map((post) => (
        <li key={post.id}>
          <PostItem
            post={post}
            disabled={pending}
            onPublish={(published) =>
              run({ type: "publish", id: post.id, published }, () =>
                setPostPublishedAction(post.id, published),
              )
            }
            onFeature={(featured) =>
              run({ type: "feature", id: post.id, featured }, () =>
                setPostFeaturedAction(post.id, featured),
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}

import type { PostGridProps } from "../types";
import { PostCard } from "./PostCard";

export function PostGrid({ posts, locale, headingAs = "h3" }: PostGridProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          locale={locale}
          headingAs={headingAs}
        />
      ))}
    </div>
  );
}

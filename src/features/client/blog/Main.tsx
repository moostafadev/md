import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getPublicPosts } from "@/server/blog/queries";
import { getT } from "@/shared/i18n/dictionaries";

import { PostCard } from "./components/PostCard";
import type { BlogPageProps } from "./types";

export async function BlogPage({ locale }: BlogPageProps) {
  const t = getT(locale);
  const posts = await getPublicPosts(locale);

  return (
    <main className="container flex flex-1 flex-col gap-4 py-6 md:gap-6 md:py-8">
      <PageHeading
        eyebrow={t.blog.eyebrow}
        title={t.blog.title}
        description={t.blog.description}
      />

      {posts.length > 0 ? (
        <section
          aria-label={t.blog.title}
          className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3"
        >
          {posts.map((post, index) => (
            <PostCard
              key={post.id}
              post={post}
              locale={locale}
              priority={index === 0}
            />
          ))}
        </section>
      ) : (
        <Card className="flex flex-col items-start gap-3 p-4 md:p-5">
          <h2 className="text-xl font-semibold">{t.blog.emptyTitle}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {t.blog.emptyDescription}
          </p>
        </Card>
      )}
    </main>
  );
}

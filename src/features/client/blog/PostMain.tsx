import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";

import { BlogContent } from "@/components/blog/BlogContent";
import { Breadcrumb } from "@/components/custom/breadcrumb";
import { Card } from "@/components/custom/card";
import { MotionScope } from "@/components/custom/motion-scope";
import { Reveal } from "@/components/custom/reveal";
import { Tag } from "@/components/custom/tag";
import { PageHeading } from "@/features/client/PageHeading";
import { getPublicPost } from "@/server/blog/queries";
import { buildToc } from "@/shared/blog/toc";
import { decodeSlug } from "@/shared/blog/slug";
import { getPath } from "@/shared/i18n/path";
import { getT } from "@/shared/i18n/dictionaries";
import { absoluteUrl } from "@/shared/seo/url";

import { CoverBadge } from "./components/CoverBadge";
import { PostCoverImage } from "./components/PostCoverImage";
import { PostCta } from "./components/PostCta";
import { PostJsonLd } from "./components/PostJsonLd";
import { PostMeta } from "./components/PostMeta";
import { PostToc } from "./components/PostToc";
import { ReadTracker } from "./components/ReadTracker";
import { RelatedPosts } from "./components/RelatedPosts";
import { PostShare } from "./components/share";
import { getBlogPostLabels } from "./content";
import type { BlogPostPageProps } from "./types";

export async function BlogPostPage({ locale, slug }: BlogPostPageProps) {
  const lookup = await getPublicPost(locale, decodeSlug(slug));

  if (!lookup) notFound();

  if (lookup.kind === "redirect") {
    redirect(`/${locale}/blog/${encodeURIComponent(lookup.slug)}`);
  }

  const post = lookup.post;
  const t = getT(locale);
  const labels = getBlogPostLabels(locale);
  const toc = buildToc(post.content);
  const shareUrl = absoluteUrl(
    getPath(locale, `/blog/${encodeURIComponent(post.slug)}`),
  );

  return (
    <main className="container flex flex-1 flex-col gap-8 py-6 md:gap-12 md:py-8">
      <PostJsonLd locale={locale} post={post} />
      <ReadTracker postId={post.id} />

      <div className="flex flex-col gap-4 md:gap-6">
        <Breadcrumb
          items={[
            { label: t.common.blog, href: "/blog" },
            { label: post.title },
          ]}
          homeLabel={t.common.home}
        />

        <header className="flex flex-col gap-3">
          <PageHeading
            eyebrow={post.category?.title ?? labels.article}
            title={post.title}
            description={post.excerpt}
          />

          <Reveal immediate delay={0.1}>
            <PostMeta
              locale={locale}
              publishedAt={post.publishedAt}
              readingMinutes={post.readingMinutes}
            />
          </Reveal>
        </header>

        <Reveal immediate delay={0.15}>
          <div className="pe-1.5 pb-1.5">
            <div className="card-shadow relative aspect-[1200/630] overflow-hidden bg-secondary">
              <PostCoverImage
                cover={post.cover}
                title={post.title}
                poster={post.poster}
                locale={locale}
                priority
                sizes="(max-width: 1152px) 100vw, 1152px"
              />

              <span className="absolute start-3 top-3 md:start-4 md:top-4">
                <MotionScope>
                  <CoverBadge>
                    {post.featured ? labels.featuredBadge : labels.article}
                  </CoverBadge>
                </MotionScope>
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
        <div className="flex min-w-0 flex-col gap-4 md:gap-6">
          <Reveal className="min-w-0">
            <Card as="article" className="min-w-0 p-4 md:p-6">
              <BlogContent blocks={post.content} locale={locale} />
            </Card>
          </Reveal>

          {post.tags.length > 0 && (
            <Reveal>
              <section
                aria-label={labels.tagsTitle}
                className="flex flex-wrap items-center gap-2"
              >
                <h2 className="text-sm font-semibold text-primary">
                  {labels.tagsTitle}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li key={tag.id}>
                      <Tag variant="soft" color="NEUTRAL" size="sm">
                        {tag.title}
                      </Tag>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
        </div>

        {toc.length > 0 && (
          <aside className="order-first lg:sticky lg:top-20 lg:order-none">
            <Reveal immediate delay={0.2}>
              <PostToc items={toc} title={labels.tocTitle} />
            </Reveal>
          </aside>
        )}
      </div>

      <Suspense fallback={null}>
        <RelatedPosts locale={locale} postId={post.id} />
      </Suspense>

      <PostCta locale={locale} labels={labels} />

      <PostShare url={shareUrl} title={post.title} labels={labels} />
    </main>
  );
}

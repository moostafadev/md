import { notFound } from "next/navigation";

import { BlogPostPage } from "@/features/client/blog";
import { getPublicPost } from "@/server/blog/queries";
import { decodeSlug } from "@/shared/blog/slug";
import { isLocale } from "@/shared/i18n/config";
import { getT } from "@/shared/i18n/dictionaries";
import { getMetadata } from "@/shared/i18n/metadata";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) notFound();

  const lookup = await getPublicPost(locale, decodeSlug(slug));

  if (!lookup) notFound();

  if (lookup.kind === "redirect") {
    const t = getT(locale);

    return getMetadata(locale, {
      title: t.blog.title,
      description: t.blog.description,
      path: "/blog",
    });
  }

  const post = lookup.post;

  return getMetadata(locale, {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    paths: {
      ar: `/blog/${post.slugs.ar}`,
      en: `/blog/${post.slugs.en}`,
    },
    image: post.cover?.url,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    keywords: post.keywords ?? undefined,
  });
}

export default async function BlogPost({ params }: Props) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) notFound();

  return <BlogPostPage locale={locale} slug={slug} />;
}

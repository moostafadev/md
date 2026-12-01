import { JsonLd } from "@/components/custom/json-ld";
import { getT } from "@/shared/i18n/dictionaries";
import { getPosterImagePath } from "@/shared/blog/poster";
import { getPath } from "@/shared/i18n/path";
import { absoluteUrl } from "@/shared/seo/url";

import type { PostJsonLdProps } from "../types";

export function PostJsonLd({ locale, post }: PostJsonLdProps) {
  const t = getT(locale);

  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    keywords: post.keywords ?? undefined,
    image:
      post.cover?.url ??
      post.posterImageUrl ??
      absoluteUrl(
        getPosterImagePath(locale, post.slug, { version: post.posterVersion }),
      ),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: locale,
    articleSection: post.category?.title,
    mainEntityOfPage: absoluteUrl(getPath(locale, `/blog/${post.slug}`)),
    author: {
      "@type": "Person",
      name: t.common.copyrightName,
    },
  };

  return <JsonLd data={data} />;
}

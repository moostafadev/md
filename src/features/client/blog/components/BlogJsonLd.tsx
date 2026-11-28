import { JsonLd } from "@/components/custom/json-ld";
import { getT } from "@/shared/i18n/dictionaries";
import { getPath } from "@/shared/i18n/path";
import { absoluteUrl } from "@/shared/seo/url";

import type { BlogJsonLdProps } from "../types";

export function BlogJsonLd({ locale, posts }: BlogJsonLdProps) {
  const t = getT(locale);

  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: absoluteUrl(getPath(locale, "/blog")),
    name: t.blog.title,
    description: t.blog.description,
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: absoluteUrl(getPath(locale, `/blog/${post.slug}`)),
      })),
    },
  };

  return <JsonLd data={data} />;
}

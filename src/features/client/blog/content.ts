import type { Locale } from "@/shared/i18n/config";

export type BlogPostLabels = {
  article: string;
  tocTitle: string;
  tagsTitle: string;
  relatedEyebrow: string;
  relatedTitle: string;
  relatedDescription: string;
};

const labels: Record<Locale, BlogPostLabels> = {
  ar: {
    article: "مقال",
    tocTitle: "محتويات المقال",
    tagsTitle: "الوسوم",
    relatedEyebrow: "قد تعجبك",
    relatedTitle: "مقالات ذات صلة",
    relatedDescription: "مقالات أخرى في نفس الموضوع قد تهمك.",
  },
  en: {
    article: "Article",
    tocTitle: "In this article",
    tagsTitle: "Tags",
    relatedEyebrow: "You may like",
    relatedTitle: "Related articles",
    relatedDescription: "More articles on similar topics you might enjoy.",
  },
};

export function getBlogPostLabels(locale: Locale) {
  return labels[locale];
}

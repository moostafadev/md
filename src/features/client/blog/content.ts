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

export type BlogPageLabels = {
  sectionsNavLabel: string;
  latestEyebrow: string;
  latestTitle: string;
  latestDescription: string;
  mostReadEyebrow: string;
  mostReadTitle: string;
  mostReadDescription: string;
  categoryEyebrow: string;
  postsCount: string;
  loadMore: string;
  loadFailed: string;
};

const pageLabels: Record<Locale, BlogPageLabels> = {
  ar: {
    sectionsNavLabel: "تصنيفات المدونة",
    latestEyebrow: "جديدنا",
    latestTitle: "آخر المقالات",
    latestDescription: "أحدث المقالات المنشورة مرتبة من الأحدث إلى الأقدم.",
    mostReadEyebrow: "اختيارات القرّاء",
    mostReadTitle: "الأكثر قراءة",
    mostReadDescription: "المقالات التي يقضي القرّاء معها أطول وقت.",
    categoryEyebrow: "تصنيف",
    postsCount: "مقال",
    loadMore: "تحميل المزيد",
    loadFailed: "تعذّر تحميل المقالات، حاول مرة أخرى.",
  },
  en: {
    sectionsNavLabel: "Blog categories",
    latestEyebrow: "What's new",
    latestTitle: "Latest articles",
    latestDescription: "The most recently published articles, newest first.",
    mostReadEyebrow: "Reader favorites",
    mostReadTitle: "Most read",
    mostReadDescription: "The articles readers spend the most time with.",
    categoryEyebrow: "Category",
    postsCount: "articles",
    loadMore: "Load more",
    loadFailed: "Could not load articles. Please try again.",
  },
};

export function getBlogPageLabels(locale: Locale) {
  return pageLabels[locale];
}

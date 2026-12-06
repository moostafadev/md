import type { Locale } from "@/shared/i18n/config";

export type BlogPostLabels = {
  article: string;
  featuredBadge: string;
  tocTitle: string;
  tagsTitle: string;
  relatedEyebrow: string;
  relatedTitle: string;
  relatedDescription: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaContact: string;
  backToBlog: string;
  shareTitle: string;
  shareOn: string;
  copyLink: string;
  linkCopied: string;
  copyFailed: string;
};

const labels: Record<Locale, BlogPostLabels> = {
  ar: {
    article: "مقال",
    featuredBadge: "مقال مميز",
    tocTitle: "محتويات المقال",
    tagsTitle: "الوسوم",
    relatedEyebrow: "قد تعجبك",
    relatedTitle: "مقالات قد تعجبك",
    relatedDescription: "مقالات أخرى في نفس الموضوع قد تهمك.",
    ctaTitle: "عندك فكرة أو مشروع؟",
    ctaDescription: "احكِ لي عنه وسأرد عليك على واتساب بما يناسب طلبك.",
    ctaContact: "تواصل معي",
    backToBlog: "كل المقالات",
    shareTitle: "شارك المقال",
    shareOn: "مشاركة عبر",
    copyLink: "نسخ الرابط",
    linkCopied: "تم نسخ الرابط",
    copyFailed: "تعذّر نسخ الرابط",
  },
  en: {
    article: "Article",
    featuredBadge: "Featured",
    tocTitle: "In this article",
    tagsTitle: "Tags",
    relatedEyebrow: "You may like",
    relatedTitle: "Articles you may like",
    relatedDescription: "More articles on similar topics you might enjoy.",
    ctaTitle: "Have an idea or a project?",
    ctaDescription:
      "Tell me about it and I'll get back to you on WhatsApp with what fits your request.",
    ctaContact: "Get in touch",
    backToBlog: "All articles",
    shareTitle: "Share this article",
    shareOn: "Share on",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    copyFailed: "Could not copy the link",
  },
};

export function getBlogPostLabels(locale: Locale) {
  return labels[locale];
}

export type BlogPageLabels = {
  sectionsNavLabel: string;
  heroLabel: string;
  featuredBadge: string;
  latestBadge: string;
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
    heroLabel: "المقال المميز وأحدث المقالات",
    featuredBadge: "مقال مميز",
    latestBadge: "الأحدث",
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
    heroLabel: "Featured and latest articles",
    featuredBadge: "Featured",
    latestBadge: "Newest",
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

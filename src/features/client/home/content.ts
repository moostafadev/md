import type { Locale } from "@/shared/i18n/config";

type SectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

type LatestPostsContent = SectionCopy & {
  viewAll: string;
};

type HomeCtaContent = {
  title: string;
  description: string;
};

type ProductSoonContent = {
  label: string;
  note: string;
};

const latestPosts: Record<Locale, LatestPostsContent> = {
  ar: {
    eyebrow: "من المدونة",
    title: "آخر المقالات",
    description:
      "اكتشف أحدث المقالات والشروحات والأفكار في تطوير المواقع والتقنيات الحديثة.",
    viewAll: "عرض كل المقالات",
  },
  en: {
    eyebrow: "From the blog",
    title: "Latest articles",
    description:
      "Explore the latest articles, tutorials, and insights about web development and modern technologies.",
    viewAll: "View all articles",
  },
};

const homeCta: Record<Locale, HomeCtaContent> = {
  ar: {
    title: "جاهز نحوّل فكرتك إلى مشروع حقيقي؟",
    description:
      "احكِ لي عن فكرتك في دقائق، وسأرد عليك على واتساب بما يناسب طلبك.",
  },
  en: {
    title: "Ready to turn your idea into a real project?",
    description:
      "Tell me about your idea in a few minutes and I'll reply on WhatsApp with what fits your request.",
  },
};

const productSoon: Record<Locale, ProductSoonContent> = {
  ar: {
    label: "قريبًا",
    note: "قيد التجهيز، سيتوفر قريبًا",
  },
  en: {
    label: "Soon",
    note: "In the works, available soon",
  },
};

export function getLatestPostsContent(locale: Locale) {
  return latestPosts[locale];
}

export function getHomeCtaContent(locale: Locale) {
  return homeCta[locale];
}

export function getProductSoonContent(locale: Locale) {
  return productSoon[locale];
}

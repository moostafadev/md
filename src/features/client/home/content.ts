import type { Locale } from "@/shared/i18n/config";

import type { WhyMeKey } from "./types";

type SectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

type LatestPostsContent = SectionCopy & {
  viewAll: string;
};

type WhyMeItem = {
  key: WhyMeKey;
  title: string;
  description: string;
};

type WhyMeContent = SectionCopy & {
  items: WhyMeItem[];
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

const whyMe: Record<Locale, WhyMeContent> = {
  ar: {
    eyebrow: "لماذا أنا",
    title: "لماذا تختار العمل معي",
    description:
      "أسس ثابتة أعتمد عليها في كل مشروع لأضمن لك نتيجة سريعة وواضحة وقابلة للنمو.",
    items: [
      {
        key: "speed",
        title: "سرعة وأداء",
        description:
          "صفحات تُحمّل بسرعة وتجربة سلسة على كل الأجهزة، لأن الأداء جزء أساسي من التصميم.",
      },
      {
        key: "seo",
        title: "جاهز لمحركات البحث",
        description:
          "بنية صحيحة وبيانات وصفية منظمة تساعد موقعك على الظهور والوصول إلى جمهوره.",
      },
      {
        key: "bilingual",
        title: "عربي وإنجليزي",
        description:
          "دعم كامل للغتين واتجاه الكتابة مع مظهر فاتح وداكن في تجربة واحدة متسقة.",
      },
      {
        key: "communication",
        title: "تواصل مباشر",
        description:
          "أتعامل معك مباشرة بدون وسطاء، وأوضح لك كل خطوة حتى التسليم.",
      },
    ],
  },
  en: {
    eyebrow: "Why me",
    title: "Why work with me",
    description:
      "Solid foundations I rely on in every project to deliver fast, clear, and scalable results.",
    items: [
      {
        key: "speed",
        title: "Speed & performance",
        description:
          "Fast-loading pages and a smooth experience on every device, because performance is part of the design.",
      },
      {
        key: "seo",
        title: "SEO ready",
        description:
          "Correct structure and organized metadata that help your site get discovered by its audience.",
      },
      {
        key: "bilingual",
        title: "Arabic & English",
        description:
          "Full support for both languages and text directions with light and dark themes in one consistent experience.",
      },
      {
        key: "communication",
        title: "Direct communication",
        description:
          "You work with me directly, with no middlemen, and I explain every step until delivery.",
      },
    ],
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

export function getWhyMeContent(locale: Locale) {
  return whyMe[locale];
}

export function getHomeCtaContent(locale: Locale) {
  return homeCta[locale];
}

export function getProductSoonContent(locale: Locale) {
  return productSoon[locale];
}

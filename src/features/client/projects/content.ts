import type { Locale } from "@/shared/i18n/config";

export type ProjectsLabels = {
  github: string;
  preview: string;
  gallery: string;
  imageCount: string;
  imageAlt: string;
  emptyTitle: string;
  emptyDescription: string;
};

const labels: Record<Locale, ProjectsLabels> = {
  ar: {
    github: "الكود المصدري",
    preview: "معاينة المشروع",
    gallery: "عرض صور المشروع",
    imageCount: "{count} صور",
    imageAlt: "{title} - صورة {index}",
    emptyTitle: "الأعمال قادمة قريبًا",
    emptyDescription: "سأضيف مشاريعي هنا فور اكتمال تجهيزها.",
  },
  en: {
    github: "Source code",
    preview: "Live preview",
    gallery: "View project images",
    imageCount: "{count} images",
    imageAlt: "{title} - image {index}",
    emptyTitle: "Projects are coming soon",
    emptyDescription: "I'll add my projects here as soon as they're ready.",
  },
};

export function getProjectsLabels(locale: Locale) {
  return labels[locale];
}

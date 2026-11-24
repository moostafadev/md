import type { Locale } from "@/shared/i18n/config";

export type ProjectsLabels = {
  github: string;
  preview: string;
  gallery: string;
  imageAlt: string;
  previous: string;
  next: string;
  goToImage: string;
  emptyTitle: string;
  emptyDescription: string;
};

const labels: Record<Locale, ProjectsLabels> = {
  ar: {
    github: "الكود المصدري",
    preview: "معاينة المشروع",
    gallery: "صور المشروع",
    imageAlt: "{title} - صورة {index}",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    goToImage: "الانتقال إلى الصورة {index}",
    emptyTitle: "الأعمال قادمة قريبًا",
    emptyDescription: "سأضيف مشاريعي هنا فور اكتمال تجهيزها.",
  },
  en: {
    github: "Source code",
    preview: "Live preview",
    gallery: "Project images",
    imageAlt: "{title} - image {index}",
    previous: "Previous image",
    next: "Next image",
    goToImage: "Go to image {index}",
    emptyTitle: "Projects are coming soon",
    emptyDescription: "I'll add my projects here as soon as they're ready.",
  },
};

export function getProjectsLabels(locale: Locale) {
  return labels[locale];
}

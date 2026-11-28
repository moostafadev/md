import type { Faq } from "@prisma/client";

import type { Locale } from "@/shared/i18n/config";

import type { AdminFaq, PublicFaq } from "./types";

export function toAdminFaq(record: Faq): AdminFaq {
  return {
    id: record.id,
    questionAr: record.questionAr,
    questionEn: record.questionEn,
    answerAr: record.answerAr,
    answerEn: record.answerEn,
    categoryAr: record.categoryAr,
    categoryEn: record.categoryEn,
    clicks: record.clicks,
    order: record.order,
    active: record.active,
  };
}

export function toPublicFaq(record: Faq, locale: Locale): PublicFaq {
  const isArabic = locale === "ar";

  const category = isArabic
    ? record.categoryAr || record.categoryEn
    : record.categoryEn || record.categoryAr;

  return {
    id: record.id,
    question: isArabic ? record.questionAr : record.questionEn,
    answer: isArabic ? record.answerAr : record.answerEn,
    category: category || null,
  };
}

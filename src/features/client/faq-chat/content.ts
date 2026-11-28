import type { Locale } from "@/shared/i18n/config";

import type { FaqChatLabels } from "./types";

const labels: Record<Locale, FaqChatLabels> = {
  ar: {
    launcher: "الأسئلة الشائعة",
    title: "الأسئلة الشائعة",
    subtitle: "اختر سؤالًا وسأجيبك فورًا",
    close: "إغلاق",
    restart: "بدء محادثة جديدة",
    log: "محادثة الأسئلة الشائعة",
    greeting: "أهلًا بك! اختر أحد الأسئلة بالأسفل وسأجيبك مباشرة.",
    botLabel: "المساعد",
    youLabel: "أنت",
    typing: "المساعد يكتب الآن",
    categoriesLabel: "التصنيفات",
    allCategories: "الكل",
    questionsLabel: "اختر سؤالًا",
    allAnswered: "اطّلعت على كل الأسئلة المتاحة هنا.",
    loading: "جارٍ تحميل الأسئلة...",
    loadFailed: "تعذر تحميل الأسئلة. حاول مرة أخرى.",
    retry: "إعادة المحاولة",
    empty: "لا توجد أسئلة متاحة حاليًا.",
    notFound: "لم أجد إجابة سؤالي",
    notFoundReply:
      "لا مشكلة! يمكنك مراسلتي مباشرة وسأرد عليك في أقرب وقت.",
    contactCta: "تواصل معي",
  },
  en: {
    launcher: "Frequently asked questions",
    title: "FAQ",
    subtitle: "Pick a question and I'll answer right away",
    close: "Close",
    restart: "Start a new chat",
    log: "FAQ conversation",
    greeting: "Hi there! Pick one of the questions below and I'll answer right away.",
    botLabel: "Assistant",
    youLabel: "You",
    typing: "The assistant is typing",
    categoriesLabel: "Categories",
    allCategories: "All",
    questionsLabel: "Pick a question",
    allAnswered: "You've gone through all the questions available here.",
    loading: "Loading questions...",
    loadFailed: "Couldn't load the questions. Please try again.",
    retry: "Try again",
    empty: "No questions are available right now.",
    notFound: "I didn't find my answer",
    notFoundReply:
      "No problem! You can message me directly and I'll get back to you as soon as possible.",
    contactCta: "Contact me",
  },
};

export function getFaqChatLabels(locale: Locale) {
  return labels[locale];
}

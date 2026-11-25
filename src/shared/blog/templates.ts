import type { Block } from "./blocks";
import { createId } from "./factory";
import type { Locale } from "@/shared/i18n/config";

export const TEMPLATE_KINDS = ["tutorial", "comparison", "tips"] as const;

export type TemplateKind = (typeof TEMPLATE_KINDS)[number];

type CalloutTone = Extract<Block, { type: "callout" }>["tone"];

const pick = (locale: Locale, ar: string, en: string) =>
  locale === "ar" ? ar : en;

const heading = (text: string): Block => ({
  id: createId(),
  type: "heading",
  level: 2,
  text,
});

const paragraph = (): Block => ({
  id: createId(),
  type: "paragraph",
  text: "",
});

const callout = (tone: CalloutTone): Block => ({
  id: createId(),
  type: "callout",
  tone,
  title: "",
  text: "",
});

const code = (): Block => ({
  id: createId(),
  type: "code",
  language: "typescript",
  filename: "",
  code: "",
});

const faq = (): Block => ({
  id: createId(),
  type: "faq",
  items: [{ question: "", answer: "" }],
});

const table = (rows: string[][]): Block => ({
  id: createId(),
  type: "table",
  header: true,
  rows,
});

const cta = (locale: Locale): Block => ({
  id: createId(),
  type: "cta",
  title: pick(locale, "عندك مشروع؟", "Have a project?"),
  text: pick(
    locale,
    "احكِ لي عن فكرتك وسأرد عليك في أقرب وقت.",
    "Tell me about your idea and I will get back to you soon.",
  ),
  label: pick(locale, "تواصل معي", "Get in touch"),
  url: "/contact",
});

const BUILDERS: Record<TemplateKind, (locale: Locale) => Block[]> = {
  tutorial: (locale) => [
    heading(pick(locale, "المقدمة", "Introduction")),
    paragraph(),
    callout("info"),
    heading(pick(locale, "الخطوة الأولى", "Step one")),
    paragraph(),
    code(),
    heading(pick(locale, "الخطوة الثانية", "Step two")),
    paragraph(),
    code(),
    heading(pick(locale, "النتيجة", "Result")),
    paragraph(),
    faq(),
    cta(locale),
  ],
  comparison: (locale) => [
    heading(pick(locale, "نظرة سريعة", "Overview")),
    paragraph(),
    heading(pick(locale, "جدول المقارنة", "Comparison table")),
    table([
      [
        pick(locale, "المعيار", "Criteria"),
        pick(locale, "الخيار الأول", "Option one"),
        pick(locale, "الخيار الثاني", "Option two"),
      ],
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ]),
    heading(pick(locale, "متى تختار الخيار الأول؟", "When to pick option one")),
    paragraph(),
    heading(
      pick(locale, "متى تختار الخيار الثاني؟", "When to pick option two"),
    ),
    paragraph(),
    heading(pick(locale, "الخلاصة", "Conclusion")),
    paragraph(),
    faq(),
    cta(locale),
  ],
  tips: (locale) => [
    heading(pick(locale, "المقدمة", "Introduction")),
    paragraph(),
    heading(pick(locale, "النصيحة الأولى", "Tip one")),
    paragraph(),
    heading(pick(locale, "النصيحة الثانية", "Tip two")),
    paragraph(),
    heading(pick(locale, "النصيحة الثالثة", "Tip three")),
    paragraph(),
    callout("success"),
    heading(pick(locale, "الخلاصة", "Conclusion")),
    paragraph(),
    cta(locale),
  ],
};

export function getTemplateBlocks(kind: TemplateKind, locale: Locale) {
  return BUILDERS[kind](locale);
}

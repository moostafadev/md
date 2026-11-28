import type { AdminFaq } from "@/server/faqs/types";

export type FaqFormValues = {
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  categoryAr: string;
  categoryEn: string;
  active: boolean;
};

export type FaqActionResult = { ok: true } | { ok: false; message: string };

export type OptimisticAction =
  | { type: "move"; from: number; to: number }
  | { type: "toggle"; id: string; active: boolean };

export type TextLimits = {
  min: number;
  max: number;
};

export type TextRuleMessages = {
  required: string;
  length: string;
};

export type FaqStats = {
  total: number;
  active: number;
  clicks: number;
  top: string | null;
};

export type FaqFormProps = {
  faq?: AdminFaq;
};

export type FaqsListProps = {
  faqs: AdminFaq[];
};

export type FaqsStatsProps = {
  faqs: AdminFaq[];
};

export type FaqItemProps = {
  faq: AdminFaq;
  index: number;
  total: number;
  disabled: boolean;
  onMove: (toIndex: number) => void;
  onToggle: (active: boolean) => void;
};

export type DeleteFaqDialogProps = {
  id: string;
  title: string;
};

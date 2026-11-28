import type { AdminFaq } from "@/server/faqs/types";

import type {
  FaqStats,
  OptimisticAction,
  TextLimits,
  TextRuleMessages,
} from "./types";

const numberFormatter = new Intl.NumberFormat("ar-EG");

export const formatNumber = (value: number) => numberFormatter.format(value);

function formatLength(message: string, limits: TextLimits) {
  return message
    .replace("{min}", String(limits.min))
    .replace("{max}", String(limits.max));
}

export function getTextRules(limits: TextLimits, messages: TextRuleMessages) {
  const length = formatLength(messages.length, limits);

  return {
    required: messages.required,
    minLength: { value: limits.min, message: length },
    maxLength: { value: limits.max, message: length },
  };
}

export function getOptionalTextRules(limits: TextLimits, message: string) {
  const length = formatLength(message, limits);

  return {
    minLength: { value: limits.min, message: length },
    maxLength: { value: limits.max, message: length },
  };
}

export function getFaqStats(faqs: AdminFaq[]): FaqStats {
  const top = faqs.reduce<AdminFaq | null>(
    (best, faq) => (faq.clicks > (best?.clicks ?? 0) ? faq : best),
    null,
  );

  return {
    total: faqs.length,
    active: faqs.filter((faq) => faq.active).length,
    clicks: faqs.reduce((sum, faq) => sum + faq.clicks, 0),
    top: top ? top.questionAr : null,
  };
}

export function applyOptimisticChange(
  faqs: AdminFaq[],
  change: OptimisticAction,
): AdminFaq[] {
  if (change.type === "toggle") {
    return faqs.map((faq) =>
      faq.id === change.id ? { ...faq, active: change.active } : faq,
    );
  }

  const next = [...faqs];
  const [moved] = next.splice(change.from, 1);

  if (!moved) return faqs;

  next.splice(change.to, 0, moved);

  return next;
}

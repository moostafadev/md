"use server";

import { isObjectId } from "@/server/db/object-id";
import { incrementFaqClicks } from "@/server/faqs/mutations";
import { getPublicFaqs } from "@/server/faqs/queries";
import type { PublicFaq } from "@/server/faqs/types";
import { isLocale } from "@/shared/i18n/config";

export async function getFaqsAction(locale: string): Promise<PublicFaq[]> {
  if (!isLocale(locale)) return [];

  return getPublicFaqs(locale);
}

export async function trackFaqClickAction(id: string): Promise<void> {
  if (!isObjectId(id)) return;

  try {
    await incrementFaqClicks(id);
  } catch {
    return;
  }
}

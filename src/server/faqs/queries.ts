import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/server/db/prisma";
import type { Locale } from "@/shared/i18n/config";

import { FAQS_TAG } from "./constants";
import { toAdminFaq, toPublicFaq } from "./mappers";
import type { AdminFaq, PublicFaq } from "./types";

export async function getPublicFaqs(locale: Locale): Promise<PublicFaq[]> {
  "use cache";

  cacheLife("days");
  cacheTag(FAQS_TAG);

  const records = await prisma.faq.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });

  return records.map((record) => toPublicFaq(record, locale));
}

export async function getAdminFaqs(): Promise<AdminFaq[]> {
  const records = await prisma.faq.findMany({
    orderBy: { order: "asc" },
  });

  return records.map(toAdminFaq);
}

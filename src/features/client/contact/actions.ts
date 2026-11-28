"use server";

import { revalidatePath } from "next/cache";

import { getClientIp } from "@/server/auth/request";
import { TICKETS_PATH } from "@/server/tickets/constants";
import { getChoiceTitle } from "@/server/tickets/choice";
import { createTicket } from "@/server/tickets/mutations";
import { hashIp, isTicketRateLimited } from "@/server/tickets/rate-limit";
import { isLocale } from "@/shared/i18n/config";
import type { Locale } from "@/shared/i18n/config";
import { ticketSchema } from "@/shared/tickets/schema";

import type { ContactFormValues, SubmitTicketResult } from "./types";

const failure = (
  reason: Extract<SubmitTicketResult, { ok: false }>["reason"],
): SubmitTicketResult => ({ ok: false, reason });

export async function submitTicketAction(
  values: ContactFormValues,
  locale: Locale,
): Promise<SubmitTicketResult> {
  if (!isLocale(locale)) return failure("invalid");

  const parsed = ticketSchema.safeParse(values);

  if (!parsed.success) return failure("invalid");

  const ipHash = hashIp(await getClientIp());

  try {
    if (await isTicketRateLimited(ipHash)) return failure("rateLimited");

    const input = parsed.data;
    let choiceTitle: string | null = null;

    if (input.clientType === "customer") {
      choiceTitle = await getChoiceTitle(input.interest, input.choice);

      if (!choiceTitle) return failure("invalid");
    }

    await createTicket(input, { locale, ipHash, choiceTitle });
  } catch {
    return failure("failed");
  }

  revalidatePath(TICKETS_PATH);

  return { ok: true };
}

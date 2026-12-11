"use server";

import { revalidatePath } from "next/cache";

import { ADMIN_HOME_PATH } from "@/features/admin/shell/constants";
import { requireSession } from "@/server/auth/session";
import { isObjectId } from "@/server/db/object-id";
import { TICKETS_PATH } from "@/server/tickets/constants";
import {
  deleteTicket,
  markTicketViewed,
  setTicketStatus,
} from "@/server/tickets/mutations";
import type { ManageableTicketStatusValue } from "@/shared/tickets/constants";
import { manageableTicketStatusSchema } from "@/shared/tickets/schema";

import { TICKETS_CONTENT } from "./content";
import type { TicketActionResult } from "./types";

const errors = TICKETS_CONTENT.errors;

const success: TicketActionResult = { ok: true };

const failure = (message: string): TicketActionResult => ({
  ok: false,
  message,
});

async function execute(
  task: () => Promise<boolean>,
): Promise<TicketActionResult> {
  try {
    const found = await task();

    if (!found) return failure(errors.notFound);
  } catch {
    return failure(errors.saveFailed);
  }

  revalidatePath(TICKETS_PATH);
  revalidatePath(ADMIN_HOME_PATH);

  return success;
}

export async function setTicketStatusAction(
  id: string,
  status: ManageableTicketStatusValue,
): Promise<TicketActionResult> {
  await requireSession();

  const parsed = manageableTicketStatusSchema.safeParse(status);

  if (!isObjectId(id) || !parsed.success) {
    return failure(errors.notFound);
  }

  return execute(() => setTicketStatus(id, parsed.data));
}

export async function markTicketViewedAction(
  id: string,
): Promise<TicketActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return execute(() => markTicketViewed(id));
}

export async function deleteTicketAction(
  id: string,
): Promise<TicketActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return execute(() => deleteTicket(id));
}

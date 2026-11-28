"use server";

import { revalidatePath, updateTag } from "next/cache";

import { requireSession } from "@/server/auth/session";
import { isObjectId } from "@/server/db/object-id";
import { FAQS_TAG } from "@/server/faqs/constants";
import {
  createFaq,
  deleteFaq,
  moveFaq,
  setFaqActive,
  updateFaq,
} from "@/server/faqs/mutations";
import { faqSchema } from "@/shared/faqs/schema";

import { FAQS_PATH } from "./constants";
import { FAQS_CONTENT } from "./content";
import type { FaqActionResult, FaqFormValues } from "./types";

const errors = FAQS_CONTENT.errors;

const success: FaqActionResult = { ok: true };

const failure = (message: string): FaqActionResult => ({
  ok: false,
  message,
});

function refreshFaqs() {
  updateTag(FAQS_TAG);
  revalidatePath(FAQS_PATH);
}

async function execute(task: () => Promise<boolean>): Promise<FaqActionResult> {
  try {
    const found = await task();

    if (!found) return failure(errors.notFound);
  } catch {
    return failure(errors.saveFailed);
  }

  refreshFaqs();

  return success;
}

export async function createFaqAction(
  values: FaqFormValues,
): Promise<FaqActionResult> {
  await requireSession();

  const parsed = faqSchema.safeParse(values);

  if (!parsed.success) return failure(errors.invalid);

  return execute(() => createFaq(parsed.data));
}

export async function updateFaqAction(
  id: string,
  values: FaqFormValues,
): Promise<FaqActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  const parsed = faqSchema.safeParse(values);

  if (!parsed.success) return failure(errors.invalid);

  return execute(() => updateFaq(id, parsed.data));
}

export async function deleteFaqAction(id: string): Promise<FaqActionResult> {
  await requireSession();

  if (!isObjectId(id)) return failure(errors.notFound);

  return execute(() => deleteFaq(id));
}

export async function toggleFaqAction(
  id: string,
  active: boolean,
): Promise<FaqActionResult> {
  await requireSession();

  if (!isObjectId(id) || typeof active !== "boolean") {
    return failure(errors.notFound);
  }

  return execute(() => setFaqActive(id, active));
}

export async function moveFaqAction(
  id: string,
  toIndex: number,
): Promise<FaqActionResult> {
  await requireSession();

  if (!isObjectId(id) || !Number.isInteger(toIndex) || toIndex < 0) {
    return failure(errors.notFound);
  }

  return execute(() => moveFaq(id, toIndex));
}

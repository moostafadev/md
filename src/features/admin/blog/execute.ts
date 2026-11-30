import { revalidatePath, updateTag } from "next/cache";

import { BLOG_TAG } from "@/server/blog/constants";
import type { MutationResult } from "@/server/blog/types";

import { BLOG_PATH } from "./constants";

export type ActionOutcome = { ok: true } | { ok: false; message: string };

export const success: ActionOutcome = { ok: true };

export const failure = (message: string): ActionOutcome => ({
  ok: false,
  message,
});

export function refreshBlog() {
  updateTag(BLOG_TAG);
  revalidatePath(BLOG_PATH, "layout");
}

type ExecuteMessages = {
  notFound: string;
  slugTaken: string;
  saveFailed: string;
};

export async function execute(
  task: () => Promise<MutationResult>,
  messages: ExecuteMessages,
): Promise<ActionOutcome> {
  try {
    const result = await task();

    if (result === "notFound") return failure(messages.notFound);
    if (result === "slugTaken") return failure(messages.slugTaken);
  } catch (error) {
    console.error("Blog mutation failed", error);
    return failure(messages.saveFailed);
  }

  refreshBlog();

  return success;
}

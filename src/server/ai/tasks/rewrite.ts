import { AI_LIMITS } from "@/shared/ai/constants";
import type { RewriteInput } from "@/shared/ai/schema";

import { buildRewritePrompt, buildSystem } from "../prompts";
import { requestJson } from "../request";
import { rewriteOutputSchema } from "../schemas";
import type { RewriteResult } from "../types";

export async function rewriteText(input: RewriteInput): Promise<RewriteResult> {
  const result = await requestJson(
    {
      system: buildSystem(),
      prompt: buildRewritePrompt(input.text, input.mode, input.locale),
      temperature: 0.6,
      maxOutputTokens: 2048,
    },
    rewriteOutputSchema,
  );

  return { text: result.text.trim().slice(0, AI_LIMITS.text.max) };
}

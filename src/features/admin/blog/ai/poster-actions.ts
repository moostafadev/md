"use server";

import { requireSession } from "@/server/auth/session";
import { AiError, generatePoster } from "@/server/ai";
import { articleContextSchema } from "@/shared/ai/schema";
import type { ArticleContextInput } from "@/shared/ai/schema";
import type { PosterSuggestion } from "@/server/ai";

import { AI_CONTENT } from "./content";

export type PosterActionResult =
  | { ok: true; data: PosterSuggestion }
  | { ok: false; message: string };

const errors = AI_CONTENT.errors;

export async function generatePosterAction(
  input: ArticleContextInput,
): Promise<PosterActionResult> {
  await requireSession();

  const parsed = articleContextSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: errors.input,
    };
  }

  try {
    const data = await generatePoster(parsed.data);

    return {
      ok: true,
      data,
    };
  } catch (error) {
    const code = error instanceof AiError ? error.code : "failed";

    console.error("Poster generation failed", {
      code,
      message: error instanceof Error ? error.message : String(error),
    });

    return {
      ok: false,
      message: errors[code],
    };
  }
}

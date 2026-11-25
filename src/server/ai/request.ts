import type { z } from "zod";

import { AiError } from "./errors";
import { generateJson } from "./openrouter";
import type { AiRequest } from "./openrouter";

const MAX_ATTEMPTS = 2;

function parseJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new AiError("invalid");
  }
}

export async function requestJson<T>(
  request: AiRequest,
  schema: z.ZodType<T>,
): Promise<T> {
  let lastError = new AiError("invalid");

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      const parsed = schema.safeParse(parseJson(await generateJson(request)));

      if (parsed.success) return parsed.data;

      lastError = new AiError("invalid");
    } catch (error) {
      if (!(error instanceof AiError) || error.code !== "invalid") throw error;

      lastError = error;
    }
  }

  throw lastError;
}

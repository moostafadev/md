import type { z } from "zod";

import { AiError } from "./errors";
import { generateGroundedJson, generateJson } from "./gemini";
import type { GeminiRequest } from "./gemini";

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
  request: GeminiRequest,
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

export async function requestGroundedJson<T>(
  request: GeminiRequest,
  schema: z.ZodType<T>,
): Promise<{ data: T; sources: { title: string; uri: string }[] }> {
  const result = await generateGroundedJson(request);
  let value: unknown;

  try {
    value = JSON.parse(
      result.text
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, ""),
    );
  } catch {
    throw new AiError("invalid");
  }

  const parsed = schema.safeParse(value);

  if (!parsed.success) throw new AiError("invalid");
  if (result.sources.length === 0) throw new AiError("noSources");

  return { data: parsed.data, sources: result.sources };
}

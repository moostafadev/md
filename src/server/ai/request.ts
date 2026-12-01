import type { z } from "zod";

import { AiError } from "./errors";
import { repairJson } from "./json-repair";
import { generateJson } from "./completion";
import type { AiRequest } from "./openrouter";

const MAX_ATTEMPTS = 2;
const TRUNCATION_GROWTH = 1.5;
const DEFAULT_MAX_OUTPUT_TOKENS = 8192;
const ERROR_CONTEXT_CHARS = 80;
const ERROR_POSITION = /position (\d+)/;

type RequestJsonOptions = {
  retryTruncated?: boolean;
};

function describeFailure(source: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  const position = Number(ERROR_POSITION.exec(message)?.[1] ?? NaN);

  return {
    message,
    around: Number.isFinite(position)
      ? source.slice(
          Math.max(0, position - ERROR_CONTEXT_CHARS),
          position + ERROR_CONTEXT_CHARS,
        )
      : source.slice(-ERROR_CONTEXT_CHARS),
  };
}

function parseJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  try {
    return JSON.parse(cleaned);
  } catch {
    const repaired = repairJson(cleaned);

    try {
      const value = JSON.parse(repaired);

      console.info("AI response repaired", { length: cleaned.length });

      return value;
    } catch (error) {
      console.warn("AI response rejected: malformed JSON", {
        length: cleaned.length,
        ...describeFailure(repaired, error),
      });

      throw new AiError("invalid");
    }
  }
}

export async function requestJson<T>(
  request: AiRequest,
  schema: z.ZodType<T>,
  { retryTruncated = false }: RequestJsonOptions = {},
): Promise<T> {
  let lastError = new AiError("invalid");
  let current = request;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      const parsed = schema.safeParse(parseJson(await generateJson(current)));

      if (parsed.success) return parsed.data;

      console.warn("AI response rejected: schema mismatch", {
        attempt: attempt + 1,
        issues: parsed.error.issues.slice(0, 5).map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      });

      lastError = new AiError("invalid");
    } catch (error) {
      if (!(error instanceof AiError)) throw error;

      const retryable =
        error.code === "invalid" ||
        (retryTruncated && error.code === "truncated");

      if (!retryable) throw error;

      lastError = error;

      if (error.code === "truncated") {
        current = {
          ...current,
          maxOutputTokens: Math.ceil(
            (current.maxOutputTokens ?? DEFAULT_MAX_OUTPUT_TOKENS) *
              TRUNCATION_GROWTH,
          ),
        };
      }
    }
  }

  throw lastError;
}

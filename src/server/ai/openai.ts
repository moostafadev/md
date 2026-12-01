import { z } from "zod";

import { AiError } from "./errors";
import type { AiRequest } from "./openrouter";

const ENDPOINT = "https://api.openai.com/v1/responses";
const DEFAULT_TIMEOUT_MS = 180_000;
const MAX_RETRIES = 1;
const BASE_RETRY_DELAY_MS = 1_000;
const MAX_RETRY_DELAY_MS = 15_000;
const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);
const BILLING_OR_QUOTA_ERROR = /insufficient_quota|billing|quota exceeded/i;

const responseSchema = z.object({
  status: z.string().optional(),
  incomplete_details: z
    .object({ reason: z.string().optional() })
    .optional(),
  output: z
    .array(
      z.object({
        type: z.string().optional(),
        content: z
          .array(
            z.object({
              type: z.string().optional(),
              text: z.string().optional(),
            }),
          )
          .optional(),
      }),
    )
    .optional(),
});

const errorSchema = z.object({
  error: z
    .object({
      message: z.string().optional(),
      type: z.string().optional(),
      code: z.union([z.string(), z.number()]).optional(),
    })
    .optional(),
});

class OpenAIHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "OpenAIHttpError";
  }
}

function getModel(request: AiRequest) {
  const modelSetting =
    request.model === "longArticle"
      ? process.env.OPENAI_LONG_ARTICLE_MODEL
      : process.env.OPENAI_ARTICLE_MODEL;

  return modelSetting?.trim() || "gpt-6-luna";
}

function toAiError(status: number, message: string) {
  if (status === 401 || /api.?key|authentication|credential/i.test(message)) {
    return new AiError("config");
  }
  if (status === 403 || /permission|not authorized|access denied/i.test(message)) {
    return new AiError("permission");
  }
  if (status === 404 || /model.*(not found|unknown|not available)/i.test(message)) {
    return new AiError("model");
  }
  if (status === 429 || BILLING_OR_QUOTA_ERROR.test(message)) {
    return new AiError("rate");
  }
  if (status === 408) return new AiError("timeout");
  if (status === 400 || status === 413 || status === 422) {
    return new AiError("request");
  }
  if (status >= 500) return new AiError("unavailable");

  return new AiError("failed");
}

function getRetryDelay(attempt: number, retryAfter: string | null) {
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds) && seconds >= 0) {
      return Math.min(seconds * 1_000, MAX_RETRY_DELAY_MS);
    }

    const retryDate = Date.parse(retryAfter);
    if (Number.isFinite(retryDate)) {
      return Math.min(Math.max(retryDate - Date.now(), 0), MAX_RETRY_DELAY_MS);
    }
  }

  return Math.min(BASE_RETRY_DELAY_MS * 2 ** attempt, MAX_RETRY_DELAY_MS);
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTimeoutError(error: unknown) {
  return (
    error instanceof Error &&
    (error.name === "TimeoutError" || error.name === "AbortError")
  );
}

async function requestWithModel(
  request: AiRequest,
  apiKey: string,
  model: string,
) {
  const timeoutMs = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    let response: Response;

    try {
      response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          instructions: request.system,
          input: request.prompt,
          max_output_tokens: request.maxOutputTokens ?? 8192,
          reasoning: { effort: "none" },
          text: { format: { type: "json_object" } },
        }),
        signal: AbortSignal.timeout(timeoutMs),
        cache: "no-store",
      });
    } catch (error) {
      if (isTimeoutError(error)) {
        throw new OpenAIHttpError(408, "timeout");
      }

      throw new OpenAIHttpError(503, "connection failed");
    }

    if (!response.ok) {
      const body = errorSchema.safeParse(
        await response.json().catch(() => null),
      );
      const message = body.success ? (body.data.error?.message ?? "") : "";
      const billingOrQuota = BILLING_OR_QUOTA_ERROR.test(
        `${message} ${body.success ? body.data.error?.code ?? "" : ""}`,
      );

      if (
        RETRYABLE_STATUSES.has(response.status) &&
        attempt < MAX_RETRIES &&
        !billingOrQuota
      ) {
        await wait(
          getRetryDelay(attempt, response.headers.get("retry-after")),
        );
        continue;
      }

      console.error("OpenAI API request failed", {
        model,
        httpStatus: response.status,
        message: message.slice(0, 300),
      });
      throw new OpenAIHttpError(response.status, message);
    }

    const payload = await response.json().catch(() => null);
    const parsed = responseSchema.safeParse(payload);
    if (!parsed.success) throw new AiError("failed");

    const output = parsed.data.output ?? [];
    const outputParts = output.flatMap((item) => item.content ?? []);
    const refusal = outputParts.some((part) => part.type === "refusal");

    if (refusal) throw new AiError("blocked");
    if (
      parsed.data.status === "incomplete" &&
      parsed.data.incomplete_details?.reason === "max_output_tokens"
    ) {
      throw new AiError("truncated");
    }

    const text = outputParts
      .filter((part) => part.type === "output_text")
      .map((part) => part.text ?? "")
      .join("")
      .trim();

    if (!text) throw new AiError("invalid");

    console.info("OpenAI generation diagnostics", {
      model,
      contentLength: text.length,
    });

    return text;
  }

  throw new AiError("unavailable");
}

export async function generateJson(request: AiRequest) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) throw new AiError("config");

  const model = getModel(request);

  try {
    return await requestWithModel(request, apiKey, model);
  } catch (error) {
    if (error instanceof AiError) throw error;
    if (error instanceof OpenAIHttpError) {
      throw toAiError(error.status, error.message);
    }
    throw error;
  }
}

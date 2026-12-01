import { z } from "zod";

import { AiError } from "./errors";

export type AiRequest = {
  system: string;
  prompt: string;
  temperature?: number;
  maxOutputTokens?: number;
  timeoutMs?: number;
  model?: "article" | "longArticle";
};

const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_TIMEOUT_MS = 90_000;
const MAX_RETRIES = 2;
const BASE_RETRY_DELAY_MS = 1_000;
const MAX_RETRY_DELAY_MS = 30_000;

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);
const TIMEOUT_STATUS = 408;
const FALLBACK_STATUSES = new Set([402, 404, 408, 429, 500, 502, 503, 504]);
const EXHAUSTED_FREE_MODEL_QUOTA = /free-models-per-day/i;

const responseSchema = z.object({
  id: z.string().optional(),
  model: z.string().optional(),
  choices: z.array(
    z.object({
      message: z.object({
        content: z.string().nullable().optional(),
      }),
      finish_reason: z.string().nullable().optional(),
      native_finish_reason: z.string().nullable().optional(),
    }),
  ),
  usage: z
    .object({
      prompt_tokens: z.number().optional(),
      completion_tokens: z.number().optional(),
      total_tokens: z.number().optional(),
      completion_tokens_details: z
        .object({
          reasoning_tokens: z.number().nullable().optional(),
        })
        .nullable()
        .optional(),
    })
    .optional(),
});

const errorSchema = z.object({
  error: z
    .object({
      message: z.string().optional(),
      code: z.union([z.string(), z.number()]).optional(),
    })
    .optional(),
});

class OpenRouterHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "OpenRouterHttpError";
  }
}

function parseModelList(value: string | undefined): string[] {
  if (!value) return [];

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function isFreeModel(model: string) {
  return model === "openrouter/free" || model.endsWith(":free");
}

function getConfig(modelType: AiRequest["model"] = "article") {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();

  if (!apiKey) throw new AiError("config");

  const isLongArticle = modelType === "longArticle";

  const model = isLongArticle
    ? process.env.OPENROUTER_LONG_ARTICLE_MODEL?.trim() ||
      "nvidia/nemotron-3-ultra-550b-a55b:free"
    : process.env.OPENROUTER_ARTICLE_MODEL?.trim() ||
      "baidu/ernie-5.5-flash-preview:free";

  const fallbackModels = parseModelList(
    isLongArticle
      ? process.env.OPENROUTER_LONG_ARTICLE_FALLBACK_MODEL
      : process.env.OPENROUTER_ARTICLE_FALLBACK_MODEL,
  );

  return {
    apiKey,
    model,
    fallbackModels: [...new Set(fallbackModels)].filter(
      (fallback) => fallback !== model,
    ),
  };
}

function toError(status: number, message: string) {
  if (status === 401 || /api.?key|authentication|credential/i.test(message)) {
    return new AiError("config");
  }

  if (
    status === 403 ||
    /permission|not authorized|access denied/i.test(message)
  ) {
    return new AiError("permission");
  }

  if (
    status === 404 ||
    /model.*(not found|unknown|not available)/i.test(message)
  ) {
    return new AiError("model");
  }

  if (
    status === 402 ||
    status === 429 ||
    /quota|rate.?limit|credits|payment required/i.test(message)
  ) {
    return new AiError("rate");
  }

  if (status === 408) return new AiError("timeout");

  if (status === 400 || status === 413 || status === 422) {
    return new AiError("request");
  }

  if (status >= 500) return new AiError("unavailable");

  return new AiError("failed");
}

function getRetryDelay(attempt: number, retryAfter: string | null): number {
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

function isTimeoutError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "TimeoutError" || error.name === "AbortError")
  );
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function requestWithModel(
  request: AiRequest,
  apiKey: string,
  model: string,
  maxRetries: number,
): Promise<string> {
  const timeoutMs = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    let response: Response;

    try {
      response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          ...(process.env.OPENROUTER_SITE_URL?.trim()
            ? { "HTTP-Referer": process.env.OPENROUTER_SITE_URL.trim() }
            : {}),
          "X-Title": process.env.OPENROUTER_APP_NAME?.trim() || "MD Blog",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: request.system },
            { role: "user", content: request.prompt },
          ],
          temperature: request.temperature ?? 0.7,
          max_tokens: request.maxOutputTokens ?? 8192,
        }),
        signal: AbortSignal.timeout(timeoutMs),
        cache: "no-store",
      });
    } catch (error) {
      if (isTimeoutError(error)) {
        console.warn("OpenRouter request timed out", { model, timeoutMs });
        throw new OpenRouterHttpError(TIMEOUT_STATUS, "timeout");
      }

      throw new AiError("failed");
    }

    if (!response.ok) {
      const body = errorSchema.safeParse(
        await response.json().catch(() => null),
      );
      const message = body.success ? (body.data.error?.message ?? "") : "";
      const exhaustedFreeModelQuota =
        response.status === 429 && EXHAUSTED_FREE_MODEL_QUOTA.test(message);

      if (
        RETRYABLE_STATUSES.has(response.status) &&
        attempt < maxRetries &&
        !exhaustedFreeModelQuota
      ) {
        const delay = getRetryDelay(
          attempt,
          response.headers.get("retry-after"),
        );

        console.warn("OpenRouter request will be retried", {
          model,
          httpStatus: response.status,
          attempt: attempt + 1,
          nextAttempt: attempt + 2,
          retryDelayMs: delay,
        });

        await wait(delay);
        continue;
      }

      console.error("OpenRouter API request failed", {
        model,
        httpStatus: response.status,
        message: message.slice(0, 300),
      });

      throw new OpenRouterHttpError(response.status, message);
    }

    let payload: unknown = null;

    try {
      payload = await response.json();
    } catch (error) {
      if (isTimeoutError(error)) {
        console.warn("OpenRouter response timed out", { model, timeoutMs });
        throw new OpenRouterHttpError(TIMEOUT_STATUS, "timeout");
      }
    }

    const data = responseSchema.safeParse(payload);

    if (!data.success) {
      console.error("OpenRouter returned an invalid response structure", {
        model,
      });

      throw new AiError("failed");
    }

    const choice = data.data.choices[0];

    console.info("OpenRouter generation diagnostics", {
      id: data.data.id,
      requestedModel: model,
      actualModel: data.data.model,
      finishReason: choice?.finish_reason,
      nativeFinishReason: choice?.native_finish_reason,
      usage: data.data.usage,
      reasoningTokens:
        data.data.usage?.completion_tokens_details?.reasoning_tokens ?? 0,
      contentLength: choice?.message.content?.length ?? 0,
    });

    if (!choice) throw new AiError("failed");

    if (choice.finish_reason === "length") {
      throw new AiError("truncated");
    }

    const content = choice.message.content?.trim();

    if (!content) throw new AiError("invalid");

    return content;
  }

  throw new AiError("unavailable");
}

export async function generateJson(request: AiRequest): Promise<string> {
  const { apiKey, model, fallbackModels } = getConfig(request.model);

  let primaryError: OpenRouterHttpError | undefined;

  const candidates = [model, ...fallbackModels];

  for (let index = 0; index < candidates.length; index += 1) {
    const candidate = candidates[index];
    if (!candidate) continue;

    try {
      return await requestWithModel(
        request,
        apiKey,
        candidate,
        index === 0 ? MAX_RETRIES : 0,
      );
    } catch (error) {
      if (!(error instanceof OpenRouterHttpError)) {
        throw error;
      }

      const modelError = error;

      primaryError ??= modelError;

      if (
        modelError.status === 429 &&
        EXHAUSTED_FREE_MODEL_QUOTA.test(modelError.message)
      ) {
        const nextPaidIndex = candidates.findIndex(
          (fallback, fallbackIndex) =>
            fallbackIndex > index && !isFreeModel(fallback),
        );

        if (nextPaidIndex >= 0) {
          console.warn(
            "OpenRouter free-model daily quota exhausted; skipping free fallbacks",
            { failedModel: candidate, fallbackModel: candidates[nextPaidIndex] },
          );
          index = nextPaidIndex - 1;
          continue;
        }

        throw toError(modelError.status, modelError.message);
      }

      const nextModel = candidates[index + 1];

      if (!FALLBACK_STATUSES.has(modelError.status) || !nextModel) {
        throw toError(primaryError.status, primaryError.message);
      }

      console.warn("OpenRouter fallback model activated", {
        failedModel: candidate,
        fallbackModel: nextModel,
        reason: `http_${modelError.status}`,
      });
    }
  }

  throw new AiError("unavailable");
}

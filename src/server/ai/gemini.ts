import { z } from "zod";

import { AiError } from "./errors";
import type { AiRequest } from "./openrouter";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_TIMEOUT_MS = 180_000;
const MAX_RETRIES = 1;
const BASE_RETRY_DELAY_MS = 1_000;
const MAX_RETRY_DELAY_MS = 15_000;
const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);
const FALLBACK_STATUSES = new Set([404, 408, 429, 500, 502, 503, 504]);
const EXHAUSTED_QUOTA =
  /quota exceeded|resource_exhausted|requests per day|daily.*limit/i;

const responseSchema = z.object({
  candidates: z
    .array(
      z.object({
        content: z
          .object({
            parts: z.array(z.object({ text: z.string().optional() })).optional(),
          })
          .optional(),
        finishReason: z.string().optional(),
      }),
    )
    .optional(),
  promptFeedback: z
    .object({ blockReason: z.string().optional() })
    .optional(),
});

const errorSchema = z.object({
  error: z.object({ message: z.string().optional() }).optional(),
});

class GeminiHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "GeminiHttpError";
  }
}

function parseModelList(value: string | undefined) {
  return value
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean) ?? [];
}

function getConfig(request: AiRequest) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new AiError("config");

  const modelSetting =
    request.model === "longArticle"
      ? process.env.GEMINI_LONG_ARTICLE_MODEL
      : request.model === "article"
        ? process.env.GEMINI_ARTICLE_MODEL
        : process.env.GEMINI_MODEL;
  const model = modelSetting?.trim() || "gemini-3.5-flash-lite";
  const fallbackSetting =
    request.model === "longArticle"
        ? process.env.GEMINI_LONG_ARTICLE_FALLBACK_MODELS
        : request.model === "article"
          ? process.env.GEMINI_ARTICLE_FALLBACK_MODELS
          : process.env.GEMINI_FALLBACK_MODELS;
  const fallbackModels = parseModelList(
    fallbackSetting ?? process.env.GEMINI_FALLBACK_MODELS,
  );

  return {
    apiKey,
    models: [...new Set([model, ...fallbackModels])],
  };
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

  if (status === 429 || /quota|rate.?limit/i.test(message)) {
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
      response = await fetch(
        `${ENDPOINT}/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: request.system }],
            },
            contents: [{ role: "user", parts: [{ text: request.prompt }] }],
            generationConfig: {
              temperature: request.temperature ?? 0.7,
              maxOutputTokens: request.maxOutputTokens ?? 8192,
              responseMimeType: "application/json",
            },
          }),
          signal: AbortSignal.timeout(timeoutMs),
          cache: "no-store",
        },
      );
    } catch (error) {
      if (isTimeoutError(error)) {
        throw new GeminiHttpError(408, "timeout");
      }

      throw new GeminiHttpError(503, "connection failed");
    }

    if (!response.ok) {
      const body = errorSchema.safeParse(
        await response.json().catch(() => null),
      );
      const message = body.success ? (body.data.error?.message ?? "") : "";
      const quotaExhausted =
        response.status === 429 && EXHAUSTED_QUOTA.test(message);

      if (
        RETRYABLE_STATUSES.has(response.status) &&
        attempt < MAX_RETRIES &&
        !quotaExhausted
      ) {
        await wait(
          getRetryDelay(attempt, response.headers.get("retry-after")),
        );
        continue;
      }

      console.error("Gemini API request failed", {
        model,
        httpStatus: response.status,
        message: message.slice(0, 300),
      });
      throw new GeminiHttpError(response.status, message);
    }

    const payload = await response.json().catch(() => null);
    const parsed = responseSchema.safeParse(payload);

    if (!parsed.success) throw new AiError("failed");

    const candidate = parsed.data.candidates?.[0];
    const finishReason = candidate?.finishReason;

    if (parsed.data.promptFeedback?.blockReason) {
      throw new AiError("blocked");
    }
    if (
      finishReason &&
      ["SAFETY", "BLOCKLIST", "PROHIBITED_CONTENT", "RECITATION"].includes(
        finishReason,
      )
    ) {
      throw new AiError("blocked");
    }
    if (finishReason === "MAX_TOKENS") throw new AiError("truncated");

    const text = candidate?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();

    if (!text) throw new AiError("invalid");

    console.info("Gemini generation diagnostics", {
      requestedModel: model,
      finishReason,
      contentLength: text.length,
    });

    return text;
  }

  throw new AiError("unavailable");
}

export async function generateJson(request: AiRequest) {
  const { apiKey, models } = getConfig(request);
  let lastError: GeminiHttpError | AiError | undefined;

  for (const [index, model] of models.entries()) {
    try {
      return await requestWithModel(request, apiKey, model);
    } catch (error) {
      if (error instanceof AiError) {
        if (error.code === "blocked") throw error;
        lastError = error;
        const nextModel = models[index + 1];

        if (!nextModel) throw error;

        console.warn("Gemini fallback model activated", {
          failedModel: model,
          fallbackModel: nextModel,
          errorCode: error.code,
        });
        continue;
      }
      if (!(error instanceof GeminiHttpError)) throw error;

      lastError = error;
      const nextModel = models[index + 1];

      if (!FALLBACK_STATUSES.has(error.status) || !nextModel) {
        throw toAiError(error.status, error.message);
      }

      console.warn("Gemini fallback model activated", {
        failedModel: model,
        fallbackModel: nextModel,
        httpStatus: error.status,
      });
    }
  }

  if (lastError instanceof GeminiHttpError) {
    throw toAiError(lastError.status, lastError.message);
  }

  throw lastError ?? new AiError("unavailable");
}

import { z } from "zod";

import { AiError } from "./errors";

export type GeminiRequest = {
  system: string;
  prompt: string;
  googleSearch?: boolean;
  temperature?: number;
  maxOutputTokens?: number;
  thinkingLevel?: "minimal" | "low" | "medium" | "high";
  timeoutMs?: number;
};

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";

const TIMEOUT_MS = 90_000;
const FALLBACK_TIMEOUT_MS = 60_000;
const MAX_RETRIES_PER_MODEL = 3;
const BASE_DELAY_MS = 1500;
const MAX_DELAY_MS = 12_000;
const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

const BLOCKED_REASONS = new Set([
  "SAFETY",
  "PROHIBITED_CONTENT",
  "BLOCKLIST",
  "SPII",
  "RECITATION",
]);

const responseSchema = z.object({
  promptFeedback: z.object({ blockReason: z.string().optional() }).optional(),
  candidates: z
    .array(
      z.object({
        finishReason: z.string().optional(),
        groundingMetadata: z
          .object({
            groundingChunks: z
              .array(
                z.object({
                  web: z
                    .object({
                      uri: z.string().optional(),
                      title: z.string().optional(),
                    })
                    .optional(),
                }),
              )
              .optional(),
          })
          .optional(),
        content: z
          .object({
            parts: z
              .array(z.object({ text: z.string().optional() }))
              .optional(),
          })
          .optional(),
      }),
    )
    .optional(),
});

const errorSchema = z.object({
  error: z
    .object({
      code: z.number().optional(),
      message: z.string().optional(),
      status: z.string().optional(),
    })
    .optional(),
});

async function getAvailableModels(apiKey: string): Promise<string[]> {
  try {
    const response = await fetch(`${ENDPOINT}?pageSize=100`, {
      headers: { "x-goog-api-key": apiKey },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) return [];

    const data = z
      .object({
        models: z
          .array(
            z.object({
              name: z.string(),
              supportedGenerationMethods: z.array(z.string()).optional(),
            }),
          )
          .optional(),
      })
      .safeParse(await response.json().catch(() => null));

    if (!data.success) return [];

    return (data.data.models ?? [])
      .filter((model) =>
        model.supportedGenerationMethods?.includes("generateContent"),
      )
      .map((model) => model.name.replace(/^models\//, ""));
  } catch {
    return [];
  }
}

async function getConfig() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) throw new AiError("config");

  const configured = [
    process.env.GEMINI_MODEL?.trim(),
    ...(process.env.GEMINI_FALLBACK_MODELS ?? "")
      .split(",")
      .map((item) => item.trim()),
  ].filter((item): item is string => Boolean(item));

  const stableFallbacks = [
    "gemini-3.5-flash-lite",
    "gemini-3.6-flash",
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
  ];

  const discovered = await getAvailableModels(apiKey);
  const preferred = discovered.filter((model) =>
    /^gemini-\d/.test(model) &&
    /(?:flash-lite|flash)(?:-|$)/.test(model),
  );

  const models = [...new Set([
    ...configured,
    ...preferred,
    ...stableFallbacks,
  ])];

  if (discovered.length > 0) {
    return {
      apiKey,
      models: models.filter((model) => discovered.includes(model)),
    };
  }

  return { apiKey, models };
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function getDelay(attempt: number, retryAfter: string | null) {
  const seconds = Number(retryAfter);

  if (Number.isFinite(seconds) && seconds > 0) {
    return Math.min(seconds * 1000, MAX_DELAY_MS);
  }

  const exponential = Math.min(BASE_DELAY_MS * 2 ** attempt, MAX_DELAY_MS);

  return exponential / 2 + Math.random() * (exponential / 2);
}

async function fetchModel(
  model: string,
  apiKey: string,
  requestBody: string,
  timeoutMs: number,
): Promise<Response> {
  const url = `${ENDPOINT}/${encodeURIComponent(model)}:generateContent`;

  for (let attempt = 0; ; attempt += 1) {
    let response: Response;

    try {
      response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: requestBody,
        signal: AbortSignal.timeout(timeoutMs),
        cache: "no-store",
      });
    } catch (error) {
      if (
        error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError")
      ) {
        console.warn("Gemini request timed out", { model, timeoutMs });
        throw new AiError("timeout");
      }

      throw new AiError("failed");
    }

    if (
      response.status === 429 ||
      !RETRYABLE_STATUSES.has(response.status) ||
      attempt >= MAX_RETRIES_PER_MODEL
    ) {
      return response;
    }

    await wait(getDelay(attempt, response.headers.get("retry-after")));
  }
}

function toError(
  status: number,
  message: string,
  providerStatus: string | undefined,
  model: string,
) {
  if (/api[\s_-]?key|credential/i.test(message) || status === 401) {
    return new AiError("config");
  }

  if (
    status === 403 ||
    /permission denied|not authorized|access denied/i.test(message)
  ) {
    return new AiError("permission");
  }

  if (
    status === 404 ||
    /model.*(not found|unknown|not supported|not available)/i.test(message)
  ) {
    return new AiError("model");
  }

  if (status === 429 || /quota|rate limit|resource_exhausted/i.test(message)) {
    return new AiError("rate");
  }

  if (status === 400) return new AiError("request");

  if (status >= 500) {
    console.error("Gemini API server error", {
      model,
      httpStatus: status,
      providerStatus,
    });

    return new AiError("unavailable");
  }

  return new AiError("failed");
}

const SWITCHABLE_CODES = new Set([
  "unavailable",
  "timeout",
  "model",
  "rate",
]);

export type GroundingSource = {
  title: string;
  uri: string;
};

export async function generateJson({
  system,
  prompt,
  googleSearch = false,
  temperature = 0.7,
  maxOutputTokens = 8192,
  thinkingLevel,
  timeoutMs = TIMEOUT_MS,
}: GeminiRequest): Promise<string> {
  const result = await generate({
    system,
    prompt,
    googleSearch,
    temperature,
    maxOutputTokens,
    thinkingLevel,
    timeoutMs,
  });

  return result.text;
}

export async function generateGroundedJson(
  request: GeminiRequest,
): Promise<{ text: string; sources: GroundingSource[] }> {
  return generate({ ...request, googleSearch: true });
}

async function generate({
  system,
  prompt,
  googleSearch = false,
  temperature = 0.7,
  maxOutputTokens = 8192,
  thinkingLevel,
  timeoutMs = TIMEOUT_MS,
}: GeminiRequest): Promise<{ text: string; sources: GroundingSource[] }> {
  const { apiKey, models } = await getConfig();
  let lastError = new AiError("failed");

  for (const [index, model] of models.entries()) {
    const requestBody = JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      ...(googleSearch ? { tools: [{ googleSearch: {} }] } : {}),
      generationConfig: {
        temperature,
        maxOutputTokens,
        responseMimeType: "application/json",
        ...(thinkingLevel &&
        (model.startsWith("gemini-3.") || model.startsWith("gemini-4."))
          ? { thinkingConfig: { thinkingLevel } }
          : {}),
      },
    });

    try {
      const response = await fetchModel(
        model,
        apiKey,
        requestBody,
        index === 0 ? timeoutMs : FALLBACK_TIMEOUT_MS,
      );

      if (!response.ok) {
        const body = errorSchema.safeParse(
          await response.json().catch(() => null),
        );

        throw toError(
          response.status,
          body.success ? (body.data.error?.message ?? "") : "",
          body.success ? body.data.error?.status : undefined,
          model,
        );
      }

      const data = responseSchema.safeParse(
        await response.json().catch(() => null),
      );

      if (!data.success) throw new AiError("failed");

      if (data.data.promptFeedback?.blockReason) throw new AiError("blocked");

      const candidate = data.data.candidates?.[0];
      if (!candidate) throw new AiError("failed");

      const reason = candidate.finishReason ?? "";

      if (reason === "MAX_TOKENS") throw new AiError("truncated");

      if (BLOCKED_REASONS.has(reason)) throw new AiError("blocked");

      const text =
        candidate.content?.parts?.map((part) => part.text ?? "").join("") ?? "";

      if (!text.trim()) throw new AiError("failed");

      const sourceMap = new Map<string, GroundingSource>();

      for (const chunk of candidate.groundingMetadata?.groundingChunks ?? []) {
        const uri = chunk.web?.uri;

        if (!uri?.startsWith("https://")) continue;

        sourceMap.set(uri, {
          uri,
          title: chunk.web?.title?.trim() || uri,
        });

        if (sourceMap.size >= 20) break;
      }

      return { text, sources: [...sourceMap.values()] };
    } catch (error) {
      if (!(error instanceof AiError)) throw error;

      lastError = error;

      if (!SWITCHABLE_CODES.has(error.code)) throw error;
    }
  }

  throw lastError;
}

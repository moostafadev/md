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

function getConfig(modelType: AiRequest["model"] = "article") {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();

  if (!apiKey) throw new AiError("config");

  const model =
    modelType === "longArticle"
      ? process.env.OPENROUTER_LONG_ARTICLE_MODEL?.trim() ||
        "nvidia/nemotron-3-ultra-550b-a55b:free"
      : process.env.OPENROUTER_ARTICLE_MODEL?.trim() ||
        "baidu/ernie-5.5-flash-preview:free";

  return { apiKey, model };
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

export async function generateJson(request: AiRequest): Promise<string> {
  const { apiKey, model } = getConfig(request.model);
  const timeoutMs = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;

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
    if (
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError")
    ) {
      console.warn("OpenRouter request timed out", { model, timeoutMs });
      throw new AiError("timeout");
    }

    throw new AiError("failed");
  }

  if (!response.ok) {
    const body = errorSchema.safeParse(await response.json().catch(() => null));

    const message = body.success ? (body.data.error?.message ?? "") : "";

    console.error("OpenRouter API request failed", {
      model,
      httpStatus: response.status,
      message: message.slice(0, 300),
    });

    throw toError(response.status, message);
  }

  const payload: unknown = await response.json().catch(() => null);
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
  });

  if (!choice) throw new AiError("failed");

  if (choice.finish_reason === "length") {
    throw new AiError("truncated");
  }

  const content = choice.message.content?.trim();

  if (!content) throw new AiError("invalid");

  return content;
}

import { AiError } from "./errors";
import { generateJson as generateGeminiJson } from "./gemini";
import { generateJson as generateOpenAIJson } from "./openai";
import { generateJson as generateOpenRouterJson } from "./openrouter";
import type { AiRequest } from "./openrouter";

export async function generateJson(request: AiRequest): Promise<string> {
  if (request.model) {
    try {
      return await generateOpenAIJson(request);
    } catch (error) {
      if (!(error instanceof AiError) || error.code === "blocked") {
        throw error;
      }

      console.warn("OpenAI failed; switching to Gemini fallback", {
        code: error.code,
      });
    }
  }

  try {
    return await generateGeminiJson(request);
  } catch (error) {
    if (!(error instanceof AiError) || error.code === "blocked") {
      throw error;
    }

    if (!process.env.OPENROUTER_API_KEY?.trim()) throw error;

    console.warn("Gemini failed; switching to OpenRouter fallback", {
      code: error.code,
    });

    return generateOpenRouterJson(request);
  }
}

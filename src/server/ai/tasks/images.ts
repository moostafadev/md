import { AI_LIMITS } from "@/shared/ai/constants";
import type { ImagesInput } from "@/shared/ai/schema";

import { buildImagesPrompt, buildSystem } from "../prompts";
import { requestJson } from "../request";
import { imagesOutputSchema } from "../schemas";
import { fitText, toOutline } from "../text";
import type { ImageSuggestion } from "../types";

export async function suggestImages(
  input: ImagesInput,
): Promise<ImageSuggestion[]> {
  const raw = await requestJson(
    {
      system: buildSystem(),
      prompt: buildImagesPrompt(input.locale, toOutline(input.content)),
      temperature: 0.5,
      maxOutputTokens: 2048,
    },
    imagesOutputSchema,
  );

  const last = input.content.length - 1;
  const used = new Set<number>();
  const suggestions: ImageSuggestion[] = [];

  for (const item of raw.suggestions) {
    const afterIndex = Math.min(last, Math.max(0, Math.round(item.afterIndex)));
    const alt = fitText(item.alt, { min: 3, max: 200 });

    if (!alt || used.has(afterIndex)) continue;

    used.add(afterIndex);
    suggestions.push({
      afterIndex,
      alt,
      caption: fitText(item.caption, { min: 0, max: 300 }),
    });

    if (suggestions.length >= AI_LIMITS.images.max) break;
  }

  return suggestions.sort((a, b) => a.afterIndex - b.afterIndex);
}

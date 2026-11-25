import { z } from "zod";

import type { TranslateInput } from "@/shared/ai/schema";
import { blocksSchema } from "@/shared/blog/blocks";
import type { Block } from "@/shared/blog/blocks";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import { createId } from "@/shared/blog/factory";

import { AiError } from "../errors";
import { buildSystem, buildTranslatePrompt } from "../prompts";
import { requestJson } from "../request";
import { fitText } from "../text";
import type { TranslatedArticle } from "../types";

type View = Record<string, unknown>;

const text = (value: unknown, fallback: string) =>
  typeof value === "string" ? value : fallback;

const strings = (value: unknown, fallback: string[]) =>
  Array.isArray(value) ? value.map((item) => String(item)) : fallback;

const record = (value: unknown): View =>
  typeof value === "object" && value !== null ? (value as View) : {};

function toView(block: Block): View {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return { type: block.type, text: block.text };
    case "list":
      return { type: block.type, items: block.items };
    case "quote":
      return { type: block.type, text: block.text, cite: block.cite };
    case "callout":
      return { type: block.type, title: block.title, text: block.text };
    case "table":
      return { type: block.type, rows: block.rows };
    case "faq":
      return { type: block.type, items: block.items };
    case "cta":
      return {
        type: block.type,
        title: block.title,
        text: block.text,
        label: block.label,
      };
    case "image":
      return { type: block.type, alt: block.alt, caption: block.caption };
    case "gallery":
      return {
        type: block.type,
        images: block.images.map((image) => ({ alt: image.alt })),
      };
    case "video":
      return { type: block.type, caption: block.caption };
    case "code":
    case "divider":
      return { type: block.type };
  }
}

function merge(source: Block, translated: View): Block {
  const id = createId();

  switch (source.type) {
    case "heading":
    case "paragraph":
      return { ...source, id, text: text(translated.text, source.text) };
    case "list":
      return { ...source, id, items: strings(translated.items, source.items) };
    case "quote":
      return {
        ...source,
        id,
        text: text(translated.text, source.text),
        cite: text(translated.cite, source.cite),
      };
    case "callout":
      return {
        ...source,
        id,
        title: text(translated.title, source.title),
        text: text(translated.text, source.text),
      };
    case "table":
      return {
        ...source,
        id,
        rows: Array.isArray(translated.rows)
          ? translated.rows.map((row) => strings(row, []))
          : source.rows,
      };
    case "faq":
      return {
        ...source,
        id,
        items: Array.isArray(translated.items)
          ? translated.items.map((item, index) => {
              const entry = record(item);
              const original = source.items[index];

              return {
                question: text(entry.question, original?.question ?? ""),
                answer: text(entry.answer, original?.answer ?? ""),
              };
            })
          : source.items,
      };
    case "cta":
      return {
        ...source,
        id,
        title: text(translated.title, source.title),
        text: text(translated.text, source.text),
        label: text(translated.label, source.label),
      };
    case "image":
      return {
        ...source,
        id,
        alt: text(translated.alt, source.alt),
        caption: text(translated.caption, source.caption),
      };
    case "gallery": {
      const images = Array.isArray(translated.images) ? translated.images : [];

      return {
        ...source,
        id,
        images: source.images.map((image, index) => ({
          ...image,
          alt: text(record(images[index]).alt, image.alt),
        })),
      };
    }
    case "video":
      return {
        ...source,
        id,
        caption: text(translated.caption, source.caption),
      };
    case "code":
    case "divider":
      return { ...source, id };
  }
}

export async function translateArticle(
  input: TranslateInput,
): Promise<TranslatedArticle> {
  const views = input.content.map(toView);

  const schema = z.object({
    title: z.string(),
    excerpt: z.string(),
    blocks: z.array(z.record(z.string(), z.unknown())).length(views.length),
  });

  const result = await requestJson(
    {
      system: buildSystem(),
      prompt: buildTranslatePrompt(
        input.from,
        input.title,
        input.excerpt,
        views,
      ),
      temperature: 0.3,
      maxOutputTokens: 16000,
    },
    schema,
  );

  const parsed = blocksSchema.safeParse(
    input.content.map((block, index) => merge(block, result.blocks[index])),
  );

  if (!parsed.success) throw new AiError("invalid");

  return {
    title: fitText(result.title, BLOG_LIMITS.title),
    excerpt: fitText(result.excerpt, BLOG_LIMITS.excerpt),
    content: parsed.data,
  };
}

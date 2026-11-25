import { AI_LIMITS } from "@/shared/ai/constants";
import type { Block } from "@/shared/blog/blocks";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import { getBlockText } from "@/shared/blog/reading-time";
import { normalizeTags } from "@/shared/projects/tags";

type Limits = { min: number; max: number };

export function fitText(value: string, { min, max }: Limits) {
  const text = value.replace(/\s+/g, " ").trim();
  const fitted = text.length > max ? text.slice(0, max).trimEnd() : text;

  return fitted.length >= min ? fitted : "";
}

export function toKeywords(value: string | string[]) {
  const source = Array.isArray(value) ? value.join(",") : value;

  return normalizeTags(source, BLOG_LIMITS.keywords).join(", ");
}

export function toPlainText(blocks: Block[]) {
  return blocks
    .map(getBlockText)
    .filter(Boolean)
    .join("\n")
    .slice(0, AI_LIMITS.context.chars);
}

export function toOutline(blocks: Block[]) {
  return blocks
    .map(
      (block, index) =>
        `${index}|${block.type}|${getBlockText(block).slice(0, 100)}`,
    )
    .join("\n");
}

import type { Block } from "./blocks";
import { WORDS_PER_MINUTE } from "./constants";
import { stripInline } from "./inline";

export function getBlockText(block: Block): string {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return stripInline(block.text);
    case "quote":
      return stripInline(`${block.text} ${block.cite}`);
    case "callout":
      return stripInline(`${block.title} ${block.text}`);
    case "list":
      return stripInline(block.items.join(" "));
    case "image":
      return block.caption;
    case "table":
      return stripInline(block.rows.flat().join(" "));
    case "faq":
      return stripInline(
        block.items.map((item) => `${item.question} ${item.answer}`).join(" "),
      );
    case "cta":
      return `${block.title} ${block.text}`;
    default:
      return "";
  }
}

export function countWords(blocks: Block[]) {
  const text = blocks.map(getBlockText).join(" ").trim();

  return text ? text.split(/\s+/).length : 0;
}

export function getReadingMinutes(blocks: Block[]) {
  return Math.max(1, Math.ceil(countWords(blocks) / WORDS_PER_MINUTE));
}

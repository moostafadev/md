import type { Block } from "./blocks";
import { getYoutubeId } from "./video";

const filled = (value: string) => value.trim().length > 0;

function normalizeTable(rows: string[][]) {
  const kept = rows.filter((row) => row.some(filled));
  const width = Math.max(0, ...kept.map((row) => row.length));

  return kept.map((row) => [
    ...row,
    ...Array<string>(width - row.length).fill(""),
  ]);
}

export function cleanBlock(block: Block): Block {
  switch (block.type) {
    case "list":
      return { ...block, items: block.items.filter(filled) };
    case "gallery":
      return {
        ...block,
        images: block.images.filter((image) => filled(image.url)),
      };
    case "faq":
      return {
        ...block,
        items: block.items.filter(
          (item) => filled(item.question) && filled(item.answer),
        ),
      };
    case "table":
      return { ...block, rows: normalizeTable(block.rows) };
    default:
      return block;
  }
}

export function isMeaningful(block: Block): boolean {
  switch (block.type) {
    case "heading":
    case "paragraph":
    case "quote":
      return filled(block.text);
    case "callout":
      return filled(block.text) || filled(block.title);
    case "list":
      return block.items.some(filled);
    case "code":
      return filled(block.code);
    case "image":
      return filled(block.url);
    case "gallery":
      return block.images.length > 0;
    case "video":
      return getYoutubeId(block.url) !== null;
    case "table":
      return block.rows.length > 0;
    case "divider":
      return true;
    case "faq":
      return block.items.length > 0;
    case "cta":
      return filled(block.title) && filled(block.label) && filled(block.url);
  }
}

export function cleanBlocks(blocks: Block[]) {
  return blocks.map(cleanBlock).filter(isMeaningful);
}

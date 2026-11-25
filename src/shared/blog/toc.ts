import type { Block } from "./blocks";
import { stripInline } from "./inline";
import { slugify } from "./slug";

export type TocItem = {
  id: string;
  blockId: string;
  level: 2 | 3 | 4;
  text: string;
};

export function buildToc(blocks: Block[]): TocItem[] {
  const used = new Map<string, number>();
  const items: TocItem[] = [];

  for (const block of blocks) {
    if (block.type !== "heading") continue;

    const text = stripInline(block.text);
    const base = slugify(text) || "section";
    const count = used.get(base) ?? 0;

    used.set(base, count + 1);
    items.push({
      id: count === 0 ? base : `${base}-${count + 1}`,
      blockId: block.id,
      level: block.level,
      text,
    });
  }

  return items;
}

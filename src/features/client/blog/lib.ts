import type { PublicPostCard } from "@/server/blog/types";

import {
  BENTO_BLOCK_SIZE,
  BENTO_LAYOUTS,
  BENTO_PARTIAL_SLOT,
} from "./constants";
import type { BentoBlock, BentoSlot } from "./types";

export function getCategorySectionId(id: string) {
  return `category-${id}`;
}

export function getBentoBlocks(posts: PublicPostCard[]): BentoBlock[] {
  const blocks: BentoBlock[] = [];

  for (let start = 0; start < posts.length; start += BENTO_BLOCK_SIZE) {
    const chunk = posts.slice(start, start + BENTO_BLOCK_SIZE);

    blocks.push({
      key: chunk[0].id,
      full: chunk.length === BENTO_BLOCK_SIZE,
      layout: blocks.length % BENTO_LAYOUTS.length,
      posts: chunk,
    });
  }

  return blocks;
}

export function getBentoSlot(block: BentoBlock, index: number): BentoSlot {
  if (!block.full) return BENTO_PARTIAL_SLOT;

  return BENTO_LAYOUTS[block.layout][index];
}

"use client";

import { useCallback, useState } from "react";

import type { Block, BlockType } from "@/shared/blog/blocks";
import { cloneBlock, createBlock } from "@/shared/blog/factory";

export function useBlocks(initial: Block[]) {
  const [blocks, setBlocks] = useState<Block[]>(initial);

  const add = useCallback((type: BlockType, index?: number) => {
    setBlocks((current) => {
      const next = [...current];

      next.splice(index ?? current.length, 0, createBlock(type));

      return next;
    });
  }, []);

  const update = useCallback((block: Block) => {
    setBlocks((current) =>
      current.map((item) => (item.id === block.id ? block : item)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setBlocks((current) => current.filter((item) => item.id !== id));
  }, []);

  const duplicate = useCallback((id: string) => {
    setBlocks((current) => {
      const index = current.findIndex((item) => item.id === id);

      if (index < 0) return current;

      const next = [...current];

      next.splice(index + 1, 0, cloneBlock(current[index]));

      return next;
    });
  }, []);

  const move = useCallback((id: string, to: number) => {
    setBlocks((current) => {
      const from = current.findIndex((item) => item.id === id);

      if (from < 0) return current;

      const next = [...current];
      const [moved] = next.splice(from, 1);

      next.splice(Math.max(0, Math.min(to, next.length)), 0, moved);

      return next;
    });
  }, []);

  return { blocks, add, update, remove, duplicate, move };
}

export type BlocksState = ReturnType<typeof useBlocks>;

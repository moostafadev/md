"use client";

import { useCallback, useState } from "react";

import type { Block, BlockType } from "@/shared/blog/blocks";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import {
  cloneBlock,
  createBlock,
  createParagraph,
} from "@/shared/blog/factory";

export type FocusPosition = "start" | "end";

type FocusTarget = { id: string; at: FocusPosition } | null;

const limit = (blocks: Block[]) => blocks.slice(0, BLOG_LIMITS.blocks.max);

export function useBlocks(initial: Block[]) {
  const [blocks, setBlocks] = useState<Block[]>(initial);
  const [focus, setFocus] = useState<FocusTarget>(null);

  const add = useCallback((type: BlockType, index?: number) => {
    const block = createBlock(type);

    setBlocks((current) => {
      const next = [...current];

      next.splice(index ?? current.length, 0, block);

      return limit(next);
    });
    setFocus({ id: block.id, at: "start" });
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

      return limit(next);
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

  const convert = useCallback((id: string, type: BlockType) => {
    const block = createBlock(type);

    setBlocks((current) =>
      current.map((item) => (item.id === id ? block : item)),
    );
    setFocus({ id: block.id, at: "start" });
  }, []);

  const split = useCallback((id: string, before: string, after: string) => {
    const created = createParagraph(after);

    setBlocks((current) => {
      const index = current.findIndex((item) => item.id === id);
      const target = current[index];

      if (!target || target.type !== "paragraph") return current;

      const next = [...current];

      next[index] = { ...target, text: before };
      next.splice(index + 1, 0, created);

      return limit(next);
    });
    setFocus({ id: created.id, at: "start" });
  }, []);

  const removeAndFocusPrevious = useCallback(
    (id: string) => {
      const index = blocks.findIndex((item) => item.id === id);

      if (index < 0) return;

      const previous = blocks[index - 1];

      setBlocks((current) => current.filter((item) => item.id !== id));
      setFocus(previous ? { id: previous.id, at: "end" } : null);
    },
    [blocks],
  );

  const insertAfter = useCallback(
    (id: string, items: Block[], replace = false) => {
      if (items.length === 0) return;

      setBlocks((current) => {
        const index = current.findIndex((item) => item.id === id);

        if (index < 0) return limit([...current, ...items]);

        const next = [...current];

        next.splice(replace ? index : index + 1, replace ? 1 : 0, ...items);

        return limit(next);
      });
      setFocus(null);
    },
    [],
  );

  const append = useCallback((items: Block[]) => {
    setBlocks((current) => limit([...current, ...items]));
    setFocus(null);
  }, []);

  const replaceAll = useCallback((items: Block[]) => {
    setBlocks(limit(items));
    setFocus(null);
  }, []);

  const clearFocus = useCallback(() => setFocus(null), []);

  return {
    blocks,
    focus,
    add,
    update,
    remove,
    duplicate,
    move,
    convert,
    split,
    removeAndFocusPrevious,
    insertAfter,
    append,
    replaceAll,
    clearFocus,
  };
}

export type BlocksState = ReturnType<typeof useBlocks>;

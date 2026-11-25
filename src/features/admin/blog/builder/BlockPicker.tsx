"use client";

import { Button } from "@/components/custom/button";
import { BLOCK_TYPES } from "@/shared/blog/constants";

import { BLOCK_ICONS } from "./constants";
import type { BlockPickerProps } from "./types";

export function BlockPicker({ labels, onPick }: BlockPickerProps) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {BLOCK_TYPES.map((type) => {
        const Icon = BLOCK_ICONS[type];

        return (
          <li key={type}>
            <Button
              type="button"
              variant="outline"
              color="NEUTRAL"
              size="sm"
              onClick={() => onPick(type)}
              className="w-full justify-start"
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              {labels.blocks[type]}
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import { Copy, Trash2 } from "lucide-react";

import { Button } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { ReorderButtons } from "@/components/custom/reorder-buttons";

import { BlockBody } from "./BlockBody";
import { BLOCK_ICONS } from "./constants";
import type { BlockCardProps } from "./types";

export function BlockCard({
  block,
  index,
  total,
  dir,
  labels,
  focus,
  paragraphKeys,
  onChange,
  onMove,
  onDuplicate,
  onRemove,
}: BlockCardProps) {
  const Icon = BLOCK_ICONS[block.type];

  return (
    <Card
      as="section"
      shadow={false}
      className="flex flex-col gap-3 p-3 md:p-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex size-8 items-center justify-center border-2 border-edge bg-accent text-primary">
            <Icon aria-hidden="true" className="size-4" />
          </span>
          {labels.blocks[block.type]}
        </span>

        <div className="flex items-center gap-1">
          <ReorderButtons index={index} total={total} onMove={onMove} />
          <Button
            type="button"
            size="icon"
            variant="ghost"
            color="NEUTRAL"
            onClick={onDuplicate}
            aria-label={labels.duplicate}
            title={labels.duplicate}
            className="size-7"
          >
            <Copy aria-hidden="true" className="size-3.5" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            color="DANGER"
            onClick={onRemove}
            aria-label={labels.remove}
            title={labels.remove}
            className="size-7"
          >
            <Trash2 aria-hidden="true" className="size-3.5" />
          </Button>
        </div>
      </header>

      <BlockBody
        block={block}
        onChange={onChange}
        dir={dir}
        labels={labels}
        focus={focus}
        paragraphKeys={paragraphKeys}
      />
    </Card>
  );
}

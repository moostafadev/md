"use client";

import { X } from "lucide-react";

import { Button } from "@/components/custom/button";

import { BLOG_TOOLS_CONTENT } from "../tools/content";
import { BlockPicker } from "./BlockPicker";
import type { SlashMenuProps } from "./types";

export function SlashMenu({ labels, onPick, onClose }: SlashMenuProps) {
  const content = BLOG_TOOLS_CONTENT.shortcuts;

  return (
    <div className="flex flex-col gap-3 border-2 border-primary/40 bg-primary/5 p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-primary">
          {content.slashTitle}
        </p>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          color="NEUTRAL"
          onClick={onClose}
          aria-label={content.slashClose}
          className="size-7"
        >
          <X aria-hidden="true" className="size-4" />
        </Button>
      </div>

      <BlockPicker labels={labels} onPick={onPick} />
    </div>
  );
}

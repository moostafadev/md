"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/custom/button";

import { BlockPicker } from "./BlockPicker";
import type { BlockInserterProps } from "./types";

export function BlockInserter({
  labels,
  onAdd,
  defaultOpen = false,
}: BlockInserterProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="soft"
        color="MAIN"
        size="sm"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="w-fit"
      >
        <Plus aria-hidden="true" className="size-4" />
        {labels.addBlock}
      </Button>

      {open && (
        <BlockPicker
          labels={labels}
          onPick={(type) => {
            onAdd(type);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

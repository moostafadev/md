"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/custom/button";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import { AreaField, TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function FaqEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"faq">) {
  const copy = labels.faq;

  const updateItem = (
    index: number,
    patch: Partial<(typeof block.items)[number]>,
  ) =>
    onChange({
      ...block,
      items: block.items.map((item, position) =>
        position === index ? { ...item, ...patch } : item,
      ),
    });

  return (
    <div className="flex flex-col gap-3">
      {block.items.map((item, index) => (
        <div
          key={index}
          className="flex flex-col gap-2 border-2 border-edge bg-card p-3"
        >
          <TextField
            label={copy.question}
            value={item.question}
            dir={dir}
            onChange={(question) => updateItem(index, { question })}
          />
          <AreaField
            label={copy.answer}
            value={item.answer}
            dir={dir}
            className="min-h-20"
            onChange={(answer) => updateItem(index, { answer })}
          />
          <Button
            type="button"
            size="sm"
            variant="soft"
            color="DANGER"
            className="w-fit"
            onClick={() =>
              onChange({
                ...block,
                items: block.items.filter((_, position) => position !== index),
              })
            }
          >
            <Trash2 aria-hidden="true" className="size-4" />
            {copy.remove}
          </Button>
        </div>
      ))}

      <Button
        type="button"
        size="sm"
        variant="outline"
        color="NEUTRAL"
        className="w-fit"
        disabled={block.items.length >= BLOG_LIMITS.faq.items}
        onClick={() =>
          onChange({
            ...block,
            items: [...block.items, { question: "", answer: "" }],
          })
        }
      >
        <Plus aria-hidden="true" className="size-4" />
        {copy.add}
      </Button>
    </div>
  );
}

"use client";

import { FileText } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/custom/button";
import { markdownToBlocks } from "@/shared/blog/markdown";

import { BLOG_TOOLS_CONTENT } from "../tools/content";
import { AreaField } from "./fields";
import type { MarkdownImportProps } from "./types";

export function MarkdownImport({ onImport }: MarkdownImportProps) {
  const content = BLOG_TOOLS_CONTENT.markdown;
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [empty, setEmpty] = useState(false);

  const close = () => {
    setOpen(false);
    setEmpty(false);
  };

  const handleSubmit = () => {
    const items = markdownToBlocks(value);

    if (items.length === 0) {
      setEmpty(true);

      return;
    }

    onImport(items);
    setValue("");
    close();
  };

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="outline"
        color="NEUTRAL"
        size="sm"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className="w-fit"
      >
        <FileText aria-hidden="true" className="size-4" />
        {content.button}
      </Button>

      {open && (
        <div className="flex flex-col gap-3 border-2 border-edge bg-card p-3">
          <AreaField
            label={content.label}
            value={value}
            dir="ltr"
            spellCheck={false}
            placeholder={content.placeholder}
            className="min-h-40 font-mono"
            onChange={(next) => {
              setValue(next);
              setEmpty(false);
            }}
          />

          {empty && (
            <span role="alert" className="text-xs font-medium text-danger">
              {content.empty}
            </span>
          )}

          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" color="MAIN" onClick={handleSubmit}>
              {content.submit}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              color="NEUTRAL"
              onClick={close}
            >
              {content.cancel}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

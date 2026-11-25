"use client";

import { LayoutTemplate } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/custom/button";
import { TEMPLATE_KINDS, getTemplateBlocks } from "@/shared/blog/templates";

import { BLOG_TOOLS_CONTENT } from "../tools/content";
import type { TemplatePickerProps } from "./types";

export function TemplatePicker({ locale, onPick }: TemplatePickerProps) {
  const content = BLOG_TOOLS_CONTENT.templates;
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="outline"
        color="NEUTRAL"
        size="sm"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="w-fit"
      >
        <LayoutTemplate aria-hidden="true" className="size-4" />
        {content.button}
      </Button>

      {open && (
        <ul className="grid gap-2 sm:grid-cols-3">
          {TEMPLATE_KINDS.map((kind) => (
            <li key={kind}>
              <button
                type="button"
                onClick={() => {
                  onPick(getTemplateBlocks(kind, locale));
                  setOpen(false);
                }}
                className="flex h-full w-full cursor-pointer flex-col items-start gap-1 border-2 border-edge bg-card p-3 text-start transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <span className="text-sm font-semibold">
                  {content.items[kind].label}
                </span>
                <span className="text-xs leading-6 text-muted-foreground">
                  {content.items[kind].description}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

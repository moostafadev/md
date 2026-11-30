"use client";

import { POSTER_TEMPLATES } from "@/shared/blog/poster";
import type { PosterTemplateKey } from "@/shared/blog/poster";

import { BLOG_CONTENT } from "../content";
import { PosterPreviewFrame } from "./PosterPreviewFrame";
import { PosterPreviewRenderer } from "./previews";
import type { PosterPreviewData } from "./types";

type PosterTemplatePickerProps = {
  value: PosterTemplateKey;
  onChange: (value: PosterTemplateKey) => void;
  preview: PosterPreviewData;
};

export function PosterTemplatePicker({
  value,
  onChange,
  preview,
}: PosterTemplatePickerProps) {
  const content = BLOG_CONTENT.posterTemplates;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold">{content.label}</p>
        <p className="text-xs text-muted-foreground">{content.hint}</p>
      </div>

      <div
        role="radiogroup"
        aria-label={content.label}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {POSTER_TEMPLATES.map((template) => {
          const active = value === template;
          const option = content.options[template];

          return (
            <label key={template} className="cursor-pointer">
              <input
                type="radio"
                name="posterTemplate"
                value={template}
                checked={active}
                onChange={() => onChange(template)}
                className="peer sr-only"
              />
              <div
                className={`overflow-hidden border-2 transition-colors ${
                  active ? "border-primary" : "border-border"
                } peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2`}
              >
                <PosterPreviewFrame>
                  <PosterPreviewRenderer template={template} {...preview} />
                </PosterPreviewFrame>
                <div className="flex flex-col gap-1 border-t-2 border-border bg-background p-3">
                  <p className="text-sm font-semibold">{option.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}

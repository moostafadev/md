"use client";

import { useState } from "react";

import { Tabs } from "@/components/custom/tabs";
import { countWords, getReadingMinutes } from "@/shared/blog/reading-time";
import { formatTemplate } from "@/shared/i18n/template";

import { BLOG_CONTENT } from "../content";
import { BlockCard } from "./BlockCard";
import { BlockInserter } from "./BlockInserter";
import { BlockPreview } from "./BlockPreview";
import type { BuilderView, ContentBuilderProps } from "./types";

export function ContentBuilder({ locale, state }: ContentBuilderProps) {
  const labels = BLOG_CONTENT.builder;
  const [view, setView] = useState<BuilderView>("edit");
  const { blocks, add, update, remove, duplicate, move } = state;
  const dir = locale === "ar" ? "rtl" : "ltr";

  const stats = formatTemplate(labels.stats, {
    blocks: blocks.length,
    words: countWords(blocks),
    minutes: getReadingMinutes(blocks),
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs<BuilderView>
          label={labels.viewLabel}
          value={view}
          onChange={setView}
          items={[
            { value: "edit", label: labels.edit },
            { value: "preview", label: labels.preview },
          ]}
        />
        <p className="text-xs font-medium text-muted-foreground">{stats}</p>
      </div>

      {view === "preview" ? (
        <BlockPreview blocks={blocks} locale={locale} />
      ) : (
        <div className="flex flex-col gap-3">
          {blocks.length === 0 && (
            <>
              <p className="text-sm text-muted-foreground">{labels.empty}</p>
              <BlockInserter labels={labels} onAdd={(type) => add(type)} />
            </>
          )}

          {blocks.map((block, index) => (
            <div key={block.id} className="flex flex-col gap-3">
              <BlockCard
                block={block}
                index={index}
                total={blocks.length}
                dir={dir}
                labels={labels}
                onChange={update}
                onMove={(to) => move(block.id, to)}
                onDuplicate={() => duplicate(block.id)}
                onRemove={() => remove(block.id)}
              />
              <BlockInserter
                labels={labels}
                onAdd={(type) => add(type, index + 1)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

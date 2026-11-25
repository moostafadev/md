"use client";

import { useState } from "react";

import { Tabs } from "@/components/custom/tabs";
import { useToast } from "@/providers/toast";
import type { Block } from "@/shared/blog/blocks";
import { looksLikeMarkdown, markdownToBlocks } from "@/shared/blog/markdown";
import { countWords, getReadingMinutes } from "@/shared/blog/reading-time";
import { formatTemplate } from "@/shared/i18n/template";

import { BLOG_CONTENT } from "../content";
import { BLOG_TOOLS_CONTENT } from "../tools/content";
import { BlockCard } from "./BlockCard";
import { BlockInserter } from "./BlockInserter";
import { BlockPreview } from "./BlockPreview";
import { MarkdownImport } from "./MarkdownImport";
import { SlashMenu } from "./SlashMenu";
import { TemplatePicker } from "./TemplatePicker";
import type { BuilderView, ContentBuilderProps } from "./types";

export function ContentBuilder({ locale, state }: ContentBuilderProps) {
  const labels = BLOG_CONTENT.builder;
  const tools = BLOG_TOOLS_CONTENT;
  const { toast } = useToast();
  const [view, setView] = useState<BuilderView>("edit");
  const [slashId, setSlashId] = useState<string | null>(null);
  const {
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
    clearFocus,
  } = state;
  const dir = locale === "ar" ? "rtl" : "ltr";

  const stats = formatTemplate(labels.stats, {
    blocks: blocks.length,
    words: countWords(blocks),
    minutes: getReadingMinutes(blocks),
  });

  const notifyImport = (items: Block[]) => {
    toast.success(
      formatTemplate(tools.markdown.imported, { count: items.length }),
    );

    const pending = items.filter(
      (item) => item.type === "image" && !item.url,
    ).length;

    if (pending > 0) {
      toast.info(
        formatTemplate(tools.markdown.imagesPending, { count: pending }),
      );
    }
  };

  const handleImport = (items: Block[]) => {
    append(items);
    notifyImport(items);
  };

  const handleTemplate = (items: Block[]) => {
    append(items);
    toast.success(tools.templates.added);
  };

  const handleView = (next: BuilderView) => {
    clearFocus();
    setSlashId(null);
    setView(next);
  };

  const pasteMarkdown = (block: Block, text: string) => {
    if (!looksLikeMarkdown(text)) return false;

    const items = markdownToBlocks(text);

    if (items.length === 0) return false;

    insertAfter(
      block.id,
      items,
      block.type === "paragraph" && block.text.trim() === "",
    );
    notifyImport(items);

    return true;
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs<BuilderView>
          label={labels.viewLabel}
          value={view}
          onChange={handleView}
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
          <TemplatePicker locale={locale} onPick={handleTemplate} />
          <MarkdownImport onImport={handleImport} />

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
                focus={focus?.id === block.id ? focus.at : null}
                paragraphKeys={{
                  onSplit: (before, after) => split(block.id, before, after),
                  onSlash: () => setSlashId(block.id),
                  onRemoveEmpty: () => removeAndFocusPrevious(block.id),
                  onPasteMarkdown: (text) => pasteMarkdown(block, text),
                }}
                onChange={update}
                onMove={(to) => move(block.id, to)}
                onDuplicate={() => duplicate(block.id)}
                onRemove={() => remove(block.id)}
              />

              {slashId === block.id && (
                <SlashMenu
                  labels={labels}
                  onClose={() => setSlashId(null)}
                  onPick={(type) => {
                    convert(block.id, type);
                    setSlashId(null);
                  }}
                />
              )}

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

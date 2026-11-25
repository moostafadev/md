"use client";

import { useFormContext } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";
import { slugify } from "@/shared/blog/slug";

import type { PostFormValues } from "../../types";
import { translateArticleAction } from "../actions";
import { LOCALE_FIELDS, SET_VALUE_OPTIONS } from "../constants";
import { AI_CONTENT } from "../content";
import { useAiTask } from "../hooks/useAiTask";
import type { AiTabProps } from "../types";
import { ContentPreview } from "./ContentPreview";
import { PreviewActions } from "./PreviewActions";
import { TaskStatus } from "./TaskStatus";

export function TranslateTab({ locale, blocksAr, blocksEn }: AiTabProps) {
  const content = AI_CONTENT.translate;
  const { toast } = useToast();
  const { getValues, setValue } = useFormContext<PostFormValues>();
  const task = useAiTask(translateArticleAction);

  const target = locale === "ar" ? "en" : "ar";
  const source = locale === "ar" ? blocksAr : blocksEn;
  const destination = locale === "ar" ? blocksEn : blocksAr;
  const from = LOCALE_FIELDS[locale];
  const to = LOCALE_FIELDS[target];
  const empty = source.blocks.length === 0;

  const handleRun = () => {
    task.run({
      from: locale,
      title: getValues(from.title),
      excerpt: getValues(from.excerpt),
      content: source.blocks,
    });
  };

  const handleApply = () => {
    if (!task.data) return;

    const { title, excerpt, content: translated } = task.data;

    if (title) {
      setValue(to.title, title, SET_VALUE_OPTIONS);

      if (!getValues(to.slug).trim()) {
        setValue(to.slug, slugify(title), SET_VALUE_OPTIONS);
      }
    }

    if (excerpt) setValue(to.excerpt, excerpt, SET_VALUE_OPTIONS);

    destination.replaceAll(translated);
    task.reset();
    toast.success(AI_CONTENT.applied);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-start gap-2 pb-1.5 pe-1.5">
        <Button
          type="button"
          color="MAIN"
          shadow
          loading={task.pending}
          disabled={empty}
          onClick={handleRun}
        >
          {locale === "ar" ? content.arToEn : content.enToAr}
        </Button>

        {empty && (
          <p className="text-xs text-muted-foreground">{content.needContent}</p>
        )}
      </div>

      <TaskStatus
        pending={task.pending}
        pendingLabel={content.pending}
        error={task.error}
      />

      {task.data && (
        <div className="flex flex-col gap-4 border-2 border-edge bg-card p-4">
          <ContentPreview
            locale={target}
            title={task.data.title}
            excerpt={task.data.excerpt}
            blocks={task.data.content}
          />
          <PreviewActions
            warning={
              destination.blocks.length > 0 ? content.replaceWarning : undefined
            }
            applyLabel={content.apply}
            onApply={handleApply}
            onReject={task.reset}
          />
        </div>
      )}
    </div>
  );
}

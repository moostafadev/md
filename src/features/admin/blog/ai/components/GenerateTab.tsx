"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";
import { ARTICLE_LENGTHS } from "@/shared/ai/constants";
import type { ArticleLength } from "@/shared/ai/constants";

import { AreaField, SelectField } from "../../builder/fields";
import type { PostFormValues } from "../../types";
import { generateArticleAction } from "../actions";
import { AI_CONTENT } from "../content";
import { useAiTask } from "../hooks/useAiTask";
import { applyArticle } from "../lib";
import type { AiTabProps } from "../types";
import { ArticlePreview } from "./ArticlePreview";
import { PreviewActions } from "./PreviewActions";
import { TaskStatus } from "./TaskStatus";

export function GenerateTab({ blocksAr, blocksEn, options }: AiTabProps) {
  const content = AI_CONTENT.generate;
  const { toast } = useToast();
  const { getValues, setValue } = useFormContext<PostFormValues>();
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [length, setLength] = useState<ArticleLength>("medium");
  const [replaces, setReplaces] = useState(false);
  const task = useAiTask(generateArticleAction);

  const handleRun = () => {
    setReplaces(
      blocksAr.blocks.length + blocksEn.blocks.length > 0 ||
        Boolean(getValues("titleAr").trim() || getValues("titleEn").trim()),
    );
    task.run({ topic, notes, length });
  };

  const handleApply = () => {
    if (!task.data) return;

    applyArticle(task.data, setValue, blocksAr, blocksEn);
    task.reset();
    toast.success(AI_CONTENT.applied);
  };

  return (
    <div className="flex flex-col gap-4">
      <AreaField
        label={content.topic}
        value={topic}
        placeholder={content.topicPlaceholder}
        className="min-h-20"
        onChange={setTopic}
      />

      <AreaField
        label={content.notes}
        value={notes}
        placeholder={content.notesPlaceholder}
        className="min-h-20"
        onChange={setNotes}
      />

      <div className="max-w-xs">
        <SelectField
          label={content.length}
          value={length}
          onChange={(value) => setLength(value as ArticleLength)}
          options={ARTICLE_LENGTHS.map((item) => ({
            value: item,
            label: content.lengths[item],
          }))}
        />
      </div>

      <div className="pb-1.5 pe-1.5">
        <Button
          type="button"
          color="MAIN"
          shadow
          loading={task.pending}
          disabled={topic.trim().length < 3}
          onClick={handleRun}
        >
          {content.submit}
        </Button>
      </div>

      <TaskStatus
        pending={task.pending}
        pendingLabel={content.pending}
        error={task.error}
      />

      {task.data && (
        <div className="flex flex-col gap-4 border-2 border-edge bg-card p-4">
          <ArticlePreview article={task.data} options={options} />
          <PreviewActions
            warning={replaces ? content.replaceWarning : undefined}
            applyLabel={content.apply}
            onApply={handleApply}
            onReject={task.reset}
          />
        </div>
      )}
    </div>
  );
}

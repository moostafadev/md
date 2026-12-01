"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";
import { AI_LIMITS, ARTICLE_LENGTHS } from "@/shared/ai/constants";
import { countWords } from "@/shared/ai/count-words";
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

type GenerateTabProps = AiTabProps & {
  initialTopic?: string;
  initialNotes?: string;
};

export function GenerateTab({
  blocksAr,
  blocksEn,
  options,
  initialTopic = "",
  initialNotes = "",
}: GenerateTabProps) {
  const content = AI_CONTENT.generate;
  const { toast } = useToast();
  const { getValues, setValue } = useFormContext<PostFormValues>();
  const [topic, setTopic] = useState(initialTopic);
  const [notes, setNotes] = useState(initialNotes);
  const [length, setLength] = useState<ArticleLength>("medium");
  const [replaces, setReplaces] = useState(false);
  const notesWordCount = countWords(notes);
  const notesExceedLimit = notesWordCount > AI_LIMITS.notes.maxWords;
  const { data, error, pending, run, reset } =
    useAiTask(generateArticleAction);

  const handleRun = () => {
    setReplaces(
      blocksAr.blocks.length + blocksEn.blocks.length > 0 ||
        Boolean(getValues("titleAr").trim() || getValues("titleEn").trim()),
    );
    run({ topic, notes, length });
  };

  const handleApply = () => {
    if (!data) return;

    applyArticle(data, setValue, blocksAr, blocksEn);
    reset();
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
        maxLength={AI_LIMITS.notes.maxChars}
        className="min-h-20"
        onChange={setNotes}
      />
      <p
        className={`-mt-3 text-xs ${notesExceedLimit ? "text-danger" : "text-muted-foreground"}`}
        aria-live="polite"
      >
        {content.notesWordCount.replace("{count}", String(notesWordCount))}
      </p>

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
      <p className="-mt-3 text-xs leading-5 text-muted-foreground">
        {content.researchNote}
      </p>

      <div className="pb-1.5 pe-1.5">
        <Button
          type="button"
          color="MAIN"
          shadow
          loading={pending}
          disabled={topic.trim().length < 3 || notesExceedLimit}
          onClick={handleRun}
        >
          {content.submit}
        </Button>
      </div>

      <TaskStatus
        pending={pending}
        pendingLabel={content.pending}
        error={error}
      />

      {data && (
        <div className="flex flex-col gap-4 border-2 border-edge bg-card p-4">
          <ArticlePreview article={data} options={options} />
          <PreviewActions
            warning={replaces ? content.replaceWarning : undefined}
            applyLabel={content.apply}
            onApply={handleApply}
            onReject={reset}
          />
        </div>
      )}
    </div>
  );
}

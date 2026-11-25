"use client";

import { useFormContext } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";

import type { PostFormValues } from "../../types";
import { generateSeoAction } from "../actions";
import { SEO_FIELDS } from "../constants";
import { AI_CONTENT } from "../content";
import { useAiTask } from "../hooks/useAiTask";
import { applySeo } from "../lib";
import type { AiTabProps } from "../types";
import { PreviewActions } from "./PreviewActions";
import { TaskStatus } from "./TaskStatus";

export function SeoTab({ blocksAr, blocksEn }: AiTabProps) {
  const content = AI_CONTENT.seo;
  const { toast } = useToast();
  const { getValues, setValue } = useFormContext<PostFormValues>();
  const task = useAiTask(generateSeoAction);
  const empty = blocksAr.blocks.length + blocksEn.blocks.length === 0;

  const handleRun = () => {
    task.run({
      titleAr: getValues("titleAr"),
      titleEn: getValues("titleEn"),
      contentAr: blocksAr.blocks,
      contentEn: blocksEn.blocks,
    });
  };

  const handleApply = () => {
    if (!task.data) return;

    applySeo(task.data, setValue);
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
          {content.submit}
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
          <dl className="grid gap-3 md:grid-cols-2">
            {SEO_FIELDS.map((field) => (
              <div key={field} className="flex flex-col gap-0.5">
                <dt className="text-xs font-semibold text-primary">
                  {content.fields[field]}
                </dt>
                <dd
                  dir={field.endsWith("En") ? "ltr" : "rtl"}
                  className="text-sm leading-6"
                >
                  {task.data?.[field] || content.empty}
                </dd>
              </div>
            ))}
          </dl>

          <PreviewActions
            warning={content.warning}
            applyLabel={content.apply}
            onApply={handleApply}
            onReject={task.reset}
          />
        </div>
      )}
    </div>
  );
}

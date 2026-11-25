"use client";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";
import { formatTemplate } from "@/shared/i18n/template";

import { suggestImagesAction } from "../actions";
import { AI_CONTENT } from "../content";
import { useAiTask } from "../hooks/useAiTask";
import { insertImagePlaceholders } from "../lib";
import type { AiTabProps } from "../types";
import { PreviewActions } from "./PreviewActions";
import { TaskStatus } from "./TaskStatus";

export function ImagesTab({ locale, blocksAr, blocksEn }: AiTabProps) {
  const content = AI_CONTENT.images;
  const { toast } = useToast();
  const task = useAiTask(suggestImagesAction);
  const state = locale === "ar" ? blocksAr : blocksEn;
  const empty = state.blocks.length === 0;
  const dir = locale === "ar" ? "rtl" : "ltr";

  const handleRun = () => {
    task.run({ locale, content: state.blocks });
  };

  const handleApply = () => {
    if (!task.data) return;

    state.replaceAll(insertImagePlaceholders(state.blocks, task.data));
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

      {task.data && task.data.length === 0 && (
        <p className="text-sm text-muted-foreground">{content.empty}</p>
      )}

      {task.data && task.data.length > 0 && (
        <div className="flex flex-col gap-4 border-2 border-edge bg-card p-4">
          <ul dir={dir} className="flex flex-col gap-3">
            {task.data.map((item) => (
              <li
                key={item.afterIndex}
                className="flex flex-col gap-1 border-2 border-edge bg-background p-3"
              >
                <p className="text-xs font-semibold text-primary">
                  {formatTemplate(content.after, {
                    index: item.afterIndex + 1,
                  })}
                </p>
                <p className="text-sm font-medium">{item.alt}</p>
                {item.caption && (
                  <p className="text-sm text-muted-foreground">
                    {item.caption}
                  </p>
                )}
              </li>
            ))}
          </ul>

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

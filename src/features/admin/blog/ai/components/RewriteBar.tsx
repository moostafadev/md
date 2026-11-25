"use client";

import { InlineText } from "@/components/blog";
import { Button } from "@/components/custom/button";
import { REWRITE_MODES } from "@/shared/ai/constants";

import { rewriteTextAction } from "../actions";
import { REWRITE_MIN_LENGTH } from "../constants";
import { AI_CONTENT } from "../content";
import { useAiTask } from "../hooks/useAiTask";
import type { RewriteBarProps } from "../types";
import { TaskStatus } from "./TaskStatus";

export function RewriteBar({ text, locale, onAccept }: RewriteBarProps) {
  const content = AI_CONTENT.rewrite;
  const task = useAiTask(rewriteTextAction);

  if (text.trim().length < REWRITE_MIN_LENGTH && !task.data) return null;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          {content.label}
        </span>

        {REWRITE_MODES.map((mode) => (
          <Button
            key={mode}
            type="button"
            size="xs"
            variant="soft"
            color="MAIN"
            disabled={task.pending}
            onClick={() => task.run({ text, mode, locale })}
          >
            {content.modes[mode]}
          </Button>
        ))}
      </div>

      <TaskStatus
        pending={task.pending}
        pendingLabel={content.pending}
        error={task.error}
      />

      {task.data && (
        <div className="flex flex-col gap-3 border-2 border-primary/40 bg-primary/5 p-3">
          <p className="text-xs font-semibold text-primary">
            {content.suggestion}
          </p>

          <p
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="leading-8 text-foreground/90"
          >
            <InlineText text={task.data.text} />
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              color="MAIN"
              onClick={() => {
                if (!task.data) return;

                onAccept(task.data.text);
                task.reset();
              }}
            >
              {content.accept}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              color="NEUTRAL"
              onClick={task.reset}
            >
              {content.reject}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

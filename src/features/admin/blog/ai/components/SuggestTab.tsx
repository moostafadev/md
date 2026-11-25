"use client";

import { useFormContext } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";

import type { PostFormValues } from "../../types";
import { suggestMetaAction } from "../actions";
import { SET_VALUE_OPTIONS } from "../constants";
import { AI_CONTENT } from "../content";
import { useAiTask } from "../hooks/useAiTask";
import type { AiTabProps } from "../types";
import { TaskStatus } from "./TaskStatus";

export function SuggestTab({ blocksAr, blocksEn, options }: AiTabProps) {
  const content = AI_CONTENT.suggest;
  const { toast } = useToast();
  const { getValues, setValue } = useFormContext<PostFormValues>();
  const task = useAiTask(suggestMetaAction);

  const handleRun = () => {
    const titleAr = getValues("titleAr");
    const titleEn = getValues("titleEn");

    if (
      !titleAr.trim() &&
      !titleEn.trim() &&
      blocksAr.blocks.length + blocksEn.blocks.length === 0
    ) {
      toast.info(content.needContent);

      return;
    }

    task.run({
      titleAr,
      titleEn,
      contentAr: blocksAr.blocks,
      contentEn: blocksEn.blocks,
    });
  };

  const handleTitle = (ar: string, en: string) => {
    setValue("titleAr", ar, SET_VALUE_OPTIONS);
    setValue("titleEn", en, SET_VALUE_OPTIONS);
    toast.success(AI_CONTENT.applied);
  };

  const handleTaxonomy = () => {
    if (!task.data) return;

    setValue("categoryId", task.data.categoryId, SET_VALUE_OPTIONS);
    setValue("tagIds", task.data.tagIds, SET_VALUE_OPTIONS);
    toast.success(AI_CONTENT.applied);
  };

  const category = options.categories.find(
    (item) => item.value === task.data?.categoryId,
  );
  const tags = options.tags.filter((item) =>
    task.data?.tagIds.includes(item.value),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="pb-1.5 pe-1.5">
        <Button
          type="button"
          color="MAIN"
          shadow
          loading={task.pending}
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
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-primary">
              {content.titles}
            </h3>

            <ul className="flex flex-col gap-2">
              {task.data.titles.map((title) => (
                <li
                  key={`${title.ar}-${title.en}`}
                  className="flex flex-wrap items-center justify-between gap-3 border-2 border-edge bg-background p-3"
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="font-semibold">{title.ar}</p>
                    <p
                      dir="ltr"
                      className="text-start text-sm text-muted-foreground"
                    >
                      {title.en}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="soft"
                    color="MAIN"
                    onClick={() => handleTitle(title.ar, title.en)}
                  >
                    {content.useTitle}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          <dl className="grid gap-3 border-t border-border pt-4 text-sm md:grid-cols-2">
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs font-semibold text-primary">
                {content.category}
              </dt>
              <dd>{category?.label ?? content.none}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs font-semibold text-primary">
                {content.tags}
              </dt>
              <dd>
                {tags.length > 0
                  ? tags.map((tag) => tag.label).join("، ")
                  : content.none}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pb-1.5 pe-1.5">
            <Button type="button" color="MAIN" shadow onClick={handleTaxonomy}>
              {content.apply}
            </Button>
            <Button
              type="button"
              variant="outline"
              color="NEUTRAL"
              onClick={task.reset}
            >
              {content.close}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

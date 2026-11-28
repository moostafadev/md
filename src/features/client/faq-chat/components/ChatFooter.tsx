import { Button } from "@/components/custom/button";

import type { ChatFooterProps } from "../types";
import { CategoryFilter } from "./CategoryFilter";
import { QuestionChips } from "./QuestionChips";
import { QuestionsSkeleton } from "./QuestionsSkeleton";

export function ChatFooter({
  status,
  labels,
  hasFaqs,
  categories,
  category,
  questions,
  typing,
  onSelectCategory,
  onAsk,
  onNotFound,
  onRetry,
}: ChatFooterProps) {
  const noteClass = "text-sm leading-7 text-muted-foreground";

  return (
    <footer className="flex max-h-[48%] shrink-0 flex-col gap-3 overflow-y-auto border-t-2 border-edge bg-card p-3">
      {status === "loading" && <QuestionsSkeleton label={labels.loading} />}

      {status === "error" && (
        <>
          <p role="alert" className={noteClass}>
            {labels.loadFailed}
          </p>

          <Button
            size="sm"
            variant="outline"
            color="NEUTRAL"
            className="w-fit"
            onClick={onRetry}
          >
            {labels.retry}
          </Button>
        </>
      )}

      {status === "ready" && !hasFaqs && (
        <p className={noteClass}>{labels.empty}</p>
      )}

      {status === "ready" && hasFaqs && (
        <>
          {categories.length > 0 && (
            <CategoryFilter
              categories={categories}
              active={category}
              labels={labels}
              onSelect={onSelectCategory}
            />
          )}

          {questions.length > 0 ? (
            <>
              <p className="text-xs font-semibold text-muted-foreground">
                {labels.questionsLabel}
              </p>

              <QuestionChips
                questions={questions}
                disabled={typing}
                label={labels.questionsLabel}
                onAsk={onAsk}
              />
            </>
          ) : (
            <p className={noteClass}>{labels.allAnswered}</p>
          )}

          <button
            type="button"
            disabled={typing}
            onClick={onNotFound}
            className="interactive focus-ring w-full cursor-pointer border-2 border-dashed border-edge px-3 py-2 text-sm font-medium text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {labels.notFound}
          </button>
        </>
      )}
    </footer>
  );
}

import type { QuestionsSkeletonProps } from "../types";

const ROWS = [0, 1, 2];

export function QuestionsSkeleton({ label }: QuestionsSkeletonProps) {
  return (
    <div role="status" className="flex flex-col gap-2">
      <span className="sr-only">{label}</span>

      {ROWS.map((row) => (
        <span
          key={row}
          aria-hidden="true"
          className="h-11 animate-pulse border-2 border-border border-s-4 bg-muted motion-reduce:animate-none"
        />
      ))}
    </div>
  );
}

import { Spin } from "@/components/icons";

import type { TaskStatusProps } from "../types";

export function TaskStatus({ pending, pendingLabel, error }: TaskStatusProps) {
  return (
    <>
      {pending && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm font-medium text-primary"
        >
          <Spin className="size-4" />
          {pendingLabel}
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="border-2 border-danger/30 bg-danger/10 p-3 text-sm font-medium text-danger"
        >
          {error}
        </div>
      )}
    </>
  );
}

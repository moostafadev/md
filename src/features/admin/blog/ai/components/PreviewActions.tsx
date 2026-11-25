import { Button } from "@/components/custom/button";

import { AI_CONTENT } from "../content";
import type { PreviewActionsProps } from "../types";

export function PreviewActions({
  warning,
  applyLabel,
  onApply,
  onReject,
}: PreviewActionsProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4">
      {warning && (
        <p className="border-2 border-warning/40 bg-warning/10 p-3 text-xs font-medium leading-6">
          {warning}
        </p>
      )}

      <div className="flex flex-wrap gap-3 pb-1.5 pe-1.5">
        <Button type="button" color="MAIN" shadow onClick={onApply}>
          {applyLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          color="NEUTRAL"
          onClick={onReject}
        >
          {AI_CONTENT.preview.reject}
        </Button>
      </div>
    </div>
  );
}

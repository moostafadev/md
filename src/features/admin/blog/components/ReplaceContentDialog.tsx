"use client";

import { Button } from "@/components/custom/button";
import { useDialog } from "@/providers/dialog";

import { BLOG_TOOLS_CONTENT } from "../tools/content";

type ReplaceContentDialogProps = {
  onConfirm: () => void;
};

export function ReplaceContentDialog({ onConfirm }: ReplaceContentDialogProps) {
  const content = BLOG_TOOLS_CONTENT.copy;
  const { closeDialog } = useDialog();

  return (
    <div className="flex flex-col gap-5">
      <p className="leading-7 text-muted-foreground">
        {content.confirmMessage}
      </p>

      <div className="flex flex-wrap justify-end gap-3 pb-1.5 pe-1.5">
        <Button variant="outline" color="NEUTRAL" onClick={closeDialog}>
          {content.cancel}
        </Button>

        <Button
          color="MAIN"
          shadow
          onClick={() => {
            onConfirm();
            closeDialog();
          }}
        >
          {content.confirm}
        </Button>
      </div>
    </div>
  );
}

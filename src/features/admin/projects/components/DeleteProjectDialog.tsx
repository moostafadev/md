"use client";

import { useTransition } from "react";

import { Button } from "@/components/custom/button";
import { useDialog } from "@/providers/dialog";
import { useToast } from "@/providers/toast";

import { deleteProjectAction } from "../actions";
import { PROJECTS_CONTENT } from "../content";
import type { DeleteProjectDialogProps } from "../types";

export function DeleteProjectDialog({ id, title }: DeleteProjectDialogProps) {
  const content = PROJECTS_CONTENT.delete;
  const { closeDialog } = useDialog();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteProjectAction(id);

      if (result.ok) {
        toast.success(PROJECTS_CONTENT.toast.deleted);
      } else {
        toast.error(result.message);
      }

      closeDialog();
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <p className="leading-7 text-muted-foreground">
        {content.message.replace("{title}", title)}
      </p>

      <div className="flex flex-wrap justify-end gap-3 pb-1.5 pe-1.5">
        <Button
          variant="outline"
          color="NEUTRAL"
          disabled={pending}
          onClick={closeDialog}
        >
          {content.cancel}
        </Button>

        <Button color="DANGER" shadow loading={pending} onClick={handleDelete}>
          {content.confirm}
        </Button>
      </div>
    </div>
  );
}

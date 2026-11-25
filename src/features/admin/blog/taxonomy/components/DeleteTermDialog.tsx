"use client";

import { useTransition } from "react";

import { Button } from "@/components/custom/button";
import { useDialog } from "@/providers/dialog";
import { useToast } from "@/providers/toast";

import { BLOG_CONTENT } from "../../content";
import type { DeleteTermDialogProps } from "../../types";
import { deleteTermAction } from "../actions";

export function DeleteTermDialog({ id, kind, title }: DeleteTermDialogProps) {
  const content = BLOG_CONTENT.taxonomy[kind];
  const actions = BLOG_CONTENT.delete;
  const { closeDialog } = useDialog();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteTermAction(id);

      if (result.ok) {
        toast.success(content.deleted);
      } else {
        toast.error(result.message);
      }

      closeDialog();
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <p className="leading-7 text-muted-foreground">
        {content.deleteMessage.replace("{title}", title)}
      </p>

      <div className="flex flex-wrap justify-end gap-3 pb-1.5 pe-1.5">
        <Button
          variant="outline"
          color="NEUTRAL"
          disabled={pending}
          onClick={closeDialog}
        >
          {actions.cancel}
        </Button>

        <Button color="DANGER" shadow loading={pending} onClick={handleDelete}>
          {actions.confirm}
        </Button>
      </div>
    </div>
  );
}

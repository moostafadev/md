"use client";

import { Languages } from "lucide-react";

import { Button } from "@/components/custom/button";
import { useDialog } from "@/providers/dialog";
import { useToast } from "@/providers/toast";
import { cloneBlock } from "@/shared/blog/factory";
import type { Locale } from "@/shared/i18n/config";

import type { BlocksState } from "../builder/hooks/useBlocks";
import { BLOG_TOOLS_CONTENT } from "../tools/content";
import { ReplaceContentDialog } from "./ReplaceContentDialog";

type CopyContentButtonProps = {
  from: Locale;
  blocksAr: BlocksState;
  blocksEn: BlocksState;
};

export function CopyContentButton({
  from,
  blocksAr,
  blocksEn,
}: CopyContentButtonProps) {
  const content = BLOG_TOOLS_CONTENT.copy;
  const { openDialog } = useDialog();
  const { toast } = useToast();
  const source = from === "ar" ? blocksAr : blocksEn;
  const target = from === "ar" ? blocksEn : blocksAr;

  const copy = () => {
    target.replaceAll(source.blocks.map(cloneBlock));
    toast.success(content.done);
  };

  const handleClick = () => {
    if (target.blocks.length === 0) {
      copy();

      return;
    }

    openDialog({
      title: content.confirmTitle,
      children: <ReplaceContentDialog onConfirm={copy} />,
    });
  };

  return (
    <Button
      type="button"
      variant="outline"
      color="NEUTRAL"
      size="sm"
      disabled={source.blocks.length === 0}
      onClick={handleClick}
    >
      <Languages aria-hidden="true" className="size-4" />
      {from === "ar" ? content.arToEn : content.enToAr}
    </Button>
  );
}

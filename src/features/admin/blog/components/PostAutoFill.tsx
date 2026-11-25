"use client";

import { Wand2 } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";
import {
  buildExcerpt,
  buildKeywords,
  buildSeoDescription,
  buildSeoTitle,
} from "@/shared/blog/auto-fill";
import type { Block } from "@/shared/blog/blocks";
import { formatTemplate } from "@/shared/i18n/template";

import { BLOG_TOOLS_CONTENT } from "../tools/content";
import type { PostFormValues } from "../types";

type AutoFillField =
  | "excerptAr"
  | "excerptEn"
  | "seoTitleAr"
  | "seoTitleEn"
  | "seoDescriptionAr"
  | "seoDescriptionEn"
  | "keywordsAr"
  | "keywordsEn";

type PostAutoFillProps = {
  contentAr: Block[];
  contentEn: Block[];
};

export function PostAutoFill({ contentAr, contentEn }: PostAutoFillProps) {
  const content = BLOG_TOOLS_CONTENT.autoFill;
  const { toast } = useToast();
  const { getValues, setValue } = useFormContext<PostFormValues>();

  const fillIfEmpty = (name: AutoFillField, value: string) => {
    if (!value || getValues(name).trim()) return 0;

    setValue(name, value, { shouldDirty: true, shouldValidate: true });

    return 1;
  };

  const handleClick = () => {
    const titleAr = getValues("titleAr");
    const titleEn = getValues("titleEn");

    const filled =
      fillIfEmpty("excerptAr", buildExcerpt(contentAr)) +
      fillIfEmpty("excerptEn", buildExcerpt(contentEn)) +
      fillIfEmpty("seoTitleAr", buildSeoTitle(titleAr)) +
      fillIfEmpty("seoTitleEn", buildSeoTitle(titleEn)) +
      fillIfEmpty("seoDescriptionAr", buildSeoDescription(contentAr)) +
      fillIfEmpty("seoDescriptionEn", buildSeoDescription(contentEn)) +
      fillIfEmpty("keywordsAr", buildKeywords(titleAr, contentAr)) +
      fillIfEmpty("keywordsEn", buildKeywords(titleEn, contentEn));

    if (filled > 0) {
      toast.success(formatTemplate(content.done, { count: filled }));
    } else {
      toast.info(content.nothing);
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        type="button"
        variant="soft"
        color="MAIN"
        size="sm"
        onClick={handleClick}
      >
        <Wand2 aria-hidden="true" className="size-4" />
        {content.button}
      </Button>
      <p className="text-xs leading-6 text-muted-foreground">{content.hint}</p>
    </div>
  );
}

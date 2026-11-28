"use client";

import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { ReorderButtons } from "@/components/custom/reorder-buttons";
import { Switch } from "@/components/custom/switch";
import { Tag } from "@/components/custom/tag";
import { useDialog } from "@/providers/dialog";

import { FAQS_CONTENT } from "../content";
import { formatNumber } from "../lib";
import type { FaqItemProps } from "../types";
import { DeleteFaqDialog } from "./DeleteFaqDialog";
import { FaqForm } from "./FaqForm";

export function FaqItem({
  faq,
  index,
  total,
  disabled,
  onMove,
  onToggle,
}: FaqItemProps) {
  const content = FAQS_CONTENT.item;
  const { openDialog } = useDialog();

  const handleEdit = () => {
    openDialog({
      title: FAQS_CONTENT.form.editTitle,
      size: "xl",
      children: <FaqForm faq={faq} />,
    });
  };

  const handleDelete = () => {
    openDialog({
      title: FAQS_CONTENT.delete.title,
      children: <DeleteFaqDialog id={faq.id} title={faq.questionAr} />,
    });
  };

  return (
    <Card as="article" className="flex flex-col gap-3 p-3 md:p-4">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="wrap-break-word text-lg font-semibold">
            {faq.questionAr}
          </h3>

          <Tag color={faq.active ? "SUCCESS" : "NEUTRAL"} variant="soft" size="xs">
            {faq.active ? content.active : content.hidden}
          </Tag>

          <Tag color="MAIN" variant="soft" size="xs">
            {faq.categoryAr ?? faq.categoryEn ?? content.noCategory}
          </Tag>

          <Tag color="NEUTRAL" variant="outline" size="xs">
            {content.clicks.replace("{count}", formatNumber(faq.clicks))}
          </Tag>
        </div>

        <p className="text-sm text-muted-foreground">
          <bdi>{faq.questionEn}</bdi>
        </p>

        <p className="line-clamp-2 text-sm leading-7 text-muted-foreground">
          {faq.answerAr}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
        <div className="flex flex-wrap items-center gap-4">
          <ReorderButtons
            index={index}
            total={total}
            disabled={disabled}
            onMove={onMove}
          />

          <Switch
            checked={faq.active}
            label={content.visibility}
            disabled={disabled}
            shadow={false}
            onCheckedChange={onToggle}
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="soft"
            color="MAIN"
            size="sm"
            disabled={disabled}
            onClick={handleEdit}
          >
            <Pencil aria-hidden="true" className="size-4" />
            {content.edit}
          </Button>

          <Button
            variant="soft"
            color="DANGER"
            size="sm"
            disabled={disabled}
            onClick={handleDelete}
          >
            <Trash2 aria-hidden="true" className="size-4" />
            {content.delete}
          </Button>
        </div>
      </div>
    </Card>
  );
}

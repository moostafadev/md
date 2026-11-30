"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";
import { useDialog } from "@/providers/dialog";

import { BLOG_CONTENT } from "../../content";
import type { TermItemProps } from "../../types";
import { getTermEditPath } from "../constants";
import { DeleteTermDialog } from "./DeleteTermDialog";

export function TermItem({ term }: TermItemProps) {
  const content = BLOG_CONTENT.taxonomy;
  const item = content.item;
  const { openDialog } = useDialog();

  const handleDelete = () => {
    openDialog({
      title: content[term.kind].delete.title,
      children: (
        <DeleteTermDialog id={term.id} kind={term.kind} title={term.titleAr} />
      ),
    });
  };

  return (
    <Card
      as="article"
      className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between md:p-4"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="wrap-break-word text-lg font-semibold">
            {term.titleAr}
          </h2>
          <Tag
            color={term.active ? "SUCCESS" : "NEUTRAL"}
            variant="soft"
            size="xs"
          >
            {term.active ? item.active : item.hidden}
          </Tag>
        </div>
        <p className="text-sm text-muted-foreground">
          <bdi>{term.titleEn}</bdi>
        </p>
        <p
          dir="ltr"
          className="text-start font-mono text-xs text-muted-foreground"
        >
          {term.slug}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href={getTermEditPath(term.kind, term.id)}
          className={getButtonClassName({
            variant: "soft",
            color: "MAIN",
            size: "sm",
          })}
        >
          <Pencil aria-hidden="true" className="size-4" />
          {item.edit}
        </Link>

        <Button variant="soft" color="DANGER" size="sm" onClick={handleDelete}>
          <Trash2 aria-hidden="true" className="size-4" />
          {item.delete}
        </Button>
      </div>
    </Card>
  );
}

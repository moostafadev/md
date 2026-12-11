"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Switch } from "@/components/custom/switch";
import { Tag } from "@/components/custom/tag";
import { useDialog } from "@/providers/dialog";
import { formatPostDate, formatPostDateTime } from "@/shared/blog/format";
import { formatPosterDate } from "@/shared/blog/poster";
import { useTheme } from "@/shared/theme/context";

import { getPostEditPath } from "../constants";
import { BLOG_CONTENT } from "../content";
import { getStatusColor } from "../lib";
import { PosterPreviewRenderer } from "../poster";
import type { PosterPreviewData } from "../poster";
import type { PostItemProps } from "../types";
import { DeletePostDialog } from "./DeletePostDialog";

const STATUS_LABELS = {
  PUBLISHED: BLOG_CONTENT.list.status.PUBLISHED,
  SCHEDULED: BLOG_CONTENT.list.status.SCHEDULED,
  DRAFT: BLOG_CONTENT.list.status.DRAFT,
} as const;

export function PostItem({
  post,
  disabled,
  onPublish,
  onFeature,
}: PostItemProps) {
  const content = {
    featured: BLOG_CONTENT.list.columns.featured,
    noCategory: BLOG_CONTENT.form.noCategory,
    publish: BLOG_CONTENT.list.actions.publish,
    feature: BLOG_CONTENT.list.columns.featured,
    edit: BLOG_CONTENT.list.actions.edit,
    delete: BLOG_CONTENT.list.actions.delete,
  };
  const { openDialog } = useDialog();
  const { resolvedTheme } = useTheme();

  const posterPreview: PosterPreviewData = {
    title: post.poster.title,
    text: post.poster.text,
    category: post.categoryTitle,
    date: formatPosterDate(new Date(post.poster.date), "ar"),
    locale: "ar",
    appearance: resolvedTheme,
    themeColor: post.poster.themeColor,
  };

  const handleDelete = () => {
    openDialog({
      title: BLOG_CONTENT.list.delete.title,
      children: <DeletePostDialog id={post.id} title={post.titleAr} />,
    });
  };

  return (
    <Card as="article" className="flex flex-col gap-3 p-3 md:p-4">
      <div className="flex min-w-0 items-start gap-3 md:gap-4">
        <div className="relative aspect-[1200/630] w-32 shrink-0 overflow-hidden border-2 border-edge bg-secondary md:w-48">
          {post.coverUrl ? (
            <Image
              src={post.coverUrl}
              alt=""
              fill
              sizes="192px"
              className="object-cover"
            />
          ) : (
            <PosterPreviewRenderer
              template={post.poster.template}
              {...posterPreview}
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="wrap-break-word text-lg font-semibold">
              {post.titleAr}
            </h2>
            <Tag color={getStatusColor(post.status)} variant="soft" size="xs">
              {STATUS_LABELS[post.status]}
            </Tag>
            {post.featured && (
              <Tag color="MAIN" variant="soft" size="xs">
                {content.featured}
              </Tag>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            <bdi>{post.titleEn}</bdi>
          </p>

          <p className="text-xs text-muted-foreground">
            {post.categoryTitle ?? content.noCategory}
            {post.publishedAt &&
              ` · ${
                post.status === "SCHEDULED"
                  ? formatPostDateTime(post.publishedAt, "ar")
                  : formatPostDate(post.publishedAt, "ar")
              }`}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
        <div className="flex flex-wrap items-center gap-4">
          <Switch
            checked={post.status === "PUBLISHED"}
            label={content.publish}
            disabled={disabled}
            shadow={false}
            onCheckedChange={onPublish}
          />
          <Switch
            checked={post.featured}
            label={content.feature}
            disabled={disabled}
            shadow={false}
            onCheckedChange={onFeature}
          />
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={getPostEditPath(post.id)}
            className={getButtonClassName({
              variant: "soft",
              color: "MAIN",
              size: "sm",
            })}
          >
            <Pencil aria-hidden="true" className="size-4" />
            {content.edit}
          </Link>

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

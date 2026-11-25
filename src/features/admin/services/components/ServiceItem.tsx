"use client";

import Image from "next/image";
import Link from "next/link";
import { ImageOff, Pencil, Trash2 } from "lucide-react";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { ReorderButtons } from "@/components/custom/reorder-buttons";
import { Switch } from "@/components/custom/switch";
import { Tag } from "@/components/custom/tag";
import { useDialog } from "@/providers/dialog";

import { getServiceEditPath } from "../constants";
import { SERVICES_CONTENT } from "../content";
import type { ServiceItemProps } from "../types";
import { DeleteServiceDialog } from "./DeleteServiceDialog";

export function ServiceItem({
  service,
  index,
  total,
  disabled,
  onMove,
  onToggle,
}: ServiceItemProps) {
  const content = SERVICES_CONTENT.item;
  const { openDialog } = useDialog();

  const handleDelete = () => {
    openDialog({
      title: SERVICES_CONTENT.delete.title,
      children: <DeleteServiceDialog id={service.id} title={service.titleAr} />,
    });
  };

  return (
    <Card as="article" className="flex flex-col gap-3 p-3 md:p-4">
      <div className="flex min-w-0 items-start gap-3 md:gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden border-2 border-edge bg-secondary md:size-24">
          {service.imageUrl ? (
            <Image
              src={service.imageUrl}
              alt=""
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <span className="flex size-full items-center justify-center text-muted-foreground">
              <ImageOff aria-hidden="true" className="size-6" />
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="wrap-break-word text-lg font-semibold">
              {service.titleAr}
            </h2>
            <Tag
              color={service.active ? "SUCCESS" : "NEUTRAL"}
              variant="soft"
              size="xs"
            >
              {service.active ? content.active : content.hidden}
            </Tag>
          </div>

          <p className="text-sm text-muted-foreground">
            <bdi>{service.titleEn}</bdi>
          </p>

          <p className="line-clamp-2 text-sm leading-7 text-muted-foreground">
            {service.descriptionAr}
          </p>
        </div>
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
            checked={service.active}
            label={content.visibility}
            disabled={disabled}
            shadow={false}
            onCheckedChange={onToggle}
          />
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={getServiceEditPath(service.id)}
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

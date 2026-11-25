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

import { getProjectEditPath } from "../constants";
import { PROJECTS_CONTENT } from "../content";
import type { ProjectItemProps } from "../types";
import { DeleteProjectDialog } from "./DeleteProjectDialog";

const VISIBLE_TECHS = 4;

export function ProjectItem({
  project,
  index,
  total,
  disabled,
  onMove,
  onToggle,
}: ProjectItemProps) {
  const content = PROJECTS_CONTENT.item;
  const { openDialog } = useDialog();
  const cover = project.images[0];
  const hiddenTechs = project.techs.length - VISIBLE_TECHS;

  const handleDelete = () => {
    openDialog({
      title: PROJECTS_CONTENT.delete.title,
      children: <DeleteProjectDialog id={project.id} title={project.titleAr} />,
    });
  };

  return (
    <Card as="article" className="flex flex-col gap-3 p-3 md:p-4">
      <div className="flex min-w-0 items-start gap-3 md:gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden border-2 border-edge bg-secondary md:size-24">
          {cover ? (
            <Image
              src={cover.url}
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
              {project.titleAr}
            </h2>
            <Tag
              color={project.active ? "SUCCESS" : "NEUTRAL"}
              variant="soft"
              size="xs"
            >
              {project.active ? content.active : content.hidden}
            </Tag>
            {project.images.length > 0 && (
              <Tag color="MAIN" variant="soft" size="xs">
                {content.imagesCount.replace(
                  "{count}",
                  String(project.images.length),
                )}
              </Tag>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            <bdi>{project.titleEn}</bdi>
          </p>

          <p className="line-clamp-2 text-sm leading-7 text-muted-foreground">
            {project.descriptionAr}
          </p>

          <ul dir="ltr" className="flex flex-wrap gap-1.5">
            {project.techs.slice(0, VISIBLE_TECHS).map((tech) => (
              <li key={tech}>
                <Tag variant="soft" color="NEUTRAL" size="xs">
                  {tech}
                </Tag>
              </li>
            ))}
            {hiddenTechs > 0 && (
              <li>
                <Tag variant="outline" color="NEUTRAL" size="xs">
                  {content.moreTechs.replace("{count}", String(hiddenTechs))}
                </Tag>
              </li>
            )}
          </ul>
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
            checked={project.active}
            label={content.visibility}
            disabled={disabled}
            shadow={false}
            onCheckedChange={onToggle}
          />
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={getProjectEditPath(project.id)}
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

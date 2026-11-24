"use client";

import { FolderKanban, Images } from "lucide-react";
import Image from "next/image";

import { useDialog } from "@/providers/dialog";

import type { ProjectCoverProps } from "../types";
import { ProjectGallery } from "./ProjectGallery";

const FRAME =
  "relative aspect-[16/10] w-full overflow-hidden border-b-2 border-(--edge) bg-secondary";

export function ProjectCover({
  images,
  title,
  labels,
  priority = false,
}: ProjectCoverProps) {
  const { openDialog } = useDialog();
  const cover = images[0];

  if (!cover) {
    return (
      <div
        aria-hidden="true"
        className={`${FRAME} flex items-center justify-center bg-accent text-primary`}
      >
        <FolderKanban className="size-10 opacity-60" />
      </div>
    );
  }

  const image = (
    <Image
      src={cover}
      alt={title}
      fill
      priority={priority}
      sizes="(min-width: 1280px) 22rem, (min-width: 768px) 45vw, 100vw"
      className="object-cover"
    />
  );

  if (images.length < 2) return <div className={FRAME}>{image}</div>;

  const handleOpen = () => {
    openDialog({
      title,
      size: "xl",
      children: (
        <ProjectGallery
          images={images}
          title={title}
          altTemplate={labels.imageAlt}
        />
      ),
    });
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      aria-label={`${labels.gallery}: ${title}`}
      className={`${FRAME} cursor-pointer`}
    >
      {image}

      <span className="absolute bottom-2 end-2 inline-flex items-center gap-1.5 border border-border bg-card/90 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
        <Images aria-hidden="true" className="size-3.5" />
        {labels.imageCount.replace("{count}", String(images.length))}
      </span>
    </button>
  );
}

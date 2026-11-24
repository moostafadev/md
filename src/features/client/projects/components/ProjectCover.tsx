import { FolderKanban } from "lucide-react";
import Image from "next/image";

import { COVER_FRAME, COVER_SIZES } from "../constants";
import type { ProjectCoverProps } from "../types";
import { ProjectSlider } from "./ProjectSlider";

export function ProjectCover({
  images,
  title,
  labels,
  priority = false,
}: ProjectCoverProps) {
  const cover = images[0];

  if (!cover) {
    return (
      <div
        aria-hidden="true"
        className={`${COVER_FRAME} flex items-center justify-center bg-accent text-primary`}
      >
        <FolderKanban className="size-10 opacity-60" />
      </div>
    );
  }

  if (images.length < 2) {
    return (
      <div className={COVER_FRAME}>
        <Image
          src={cover}
          alt={title}
          fill
          priority={priority}
          sizes={COVER_SIZES}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <ProjectSlider
      images={images}
      title={title}
      labels={labels}
      priority={priority}
    />
  );
}

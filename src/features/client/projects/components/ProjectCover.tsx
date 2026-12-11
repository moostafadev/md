"use client";

import { FolderKanban } from "lucide-react";
import Image from "next/image";
import { m } from "motion/react";

import { COVER_FRAME, COVER_SIZES, PREVIEW_QUALITY } from "../constants";
import { getRevealProps } from "../motion";
import type { ProjectCoverProps } from "../types";
import { CoverMotion } from "./CoverMotion";
import { CoverSplit } from "./CoverSplit";
import { ProjectSlider } from "./ProjectSlider";

export function ProjectCover({
  images,
  title,
  labels,
  priority = false,
  autoReveal = false,
}: ProjectCoverProps) {
  const logo = images[0];
  const preview = images[1];

  if (!logo) {
    return (
      <div
        aria-hidden="true"
        className={`${COVER_FRAME} flex items-center justify-center bg-accent text-primary`}
      >
        <FolderKanban className="size-10 opacity-60" />
      </div>
    );
  }

  if (!preview) {
    return (
      <div className={`${COVER_FRAME} isolate bg-secondary`}>
        <Image
          src={logo}
          alt={title}
          fill
          priority={priority}
          sizes={COVER_SIZES}
          className="object-contain p-8 sm:p-10"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/10 via-transparent to-primary/10" />
      </div>
    );
  }

  if (images.length === 2) {
    return (
      <CoverMotion>
        <m.div
          {...getRevealProps(autoReveal)}
          tabIndex={0}
          className={`${COVER_FRAME} isolate focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`}
        >
          <CoverSplit logo={logo} alt={title} priority={priority}>
            <Image
              src={preview}
              alt=""
              fill
              quality={PREVIEW_QUALITY}
              sizes={COVER_SIZES}
              className="object-cover"
            />
          </CoverSplit>
        </m.div>
      </CoverMotion>
    );
  }

  return (
    <CoverMotion>
      <ProjectSlider
        images={images}
        title={title}
        labels={labels}
        priority={priority}
        autoReveal={autoReveal}
      />
    </CoverMotion>
  );
}

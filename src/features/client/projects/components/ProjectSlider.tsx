"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { m } from "motion/react";
import type { MotionStyle } from "motion/react";

import { COVER_FRAME, COVER_SIZES, PREVIEW_QUALITY } from "../constants";
import { useSlider } from "../hooks/useSlider";
import { formatTemplate } from "../lib";
import { getRevealProps } from "../motion";
import type { ProjectSliderProps } from "../types";
import { CoverSplit } from "./CoverSplit";
import { SliderControls } from "./SliderControls";

export function ProjectSlider({
  images,
  title,
  labels,
  priority = false,
  autoReveal = false,
}: ProjectSliderProps) {
  const logo = images[0];
  const galleryImages = images.slice(1);

  const {
    frameRef,
    index,
    position,
    dragOffset,
    dragging,
    goTo,
    handleKeyDown,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
  } = useSlider(galleryImages.length);

  const trackStyle = {
    "--i": position,
    "--d": dragOffset,
  } as unknown as MotionStyle;

  return (
    <m.section
      ref={frameRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${labels.gallery}: ${title}`}
      tabIndex={0}
      {...getRevealProps(autoReveal)}
      onKeyDown={handleKeyDown}
      className={`group ${COVER_FRAME} isolate focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`}
    >
      <CoverSplit logo={logo} alt="" priority={priority}>
        <m.ul
          style={trackStyle}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className={`relative z-0 h-full w-full touch-pan-y select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {galleryImages.map((src, slidePosition) => (
            <li
              key={src}
              aria-roledescription="slide"
              aria-hidden={slidePosition !== index}
              style={{ "--p": slidePosition } as CSSProperties}
              className="absolute inset-0 translate-x-[calc((var(--p)-var(--i))*(100%+2px)+var(--d))] rtl:translate-x-[calc((var(--i)-var(--p))*(100%+2px)+var(--d))]"
            >
              <Image
                src={src}
                alt={formatTemplate(labels.imageAlt, {
                  title,
                  index: slidePosition + 1,
                })}
                fill
                priority={priority && slidePosition === 0}
                quality={PREVIEW_QUALITY}
                sizes={COVER_SIZES}
                draggable={false}
                className="object-cover"
              />
            </li>
          ))}
        </m.ul>
      </CoverSplit>

      <div className="relative z-30">
        <SliderControls
          index={index}
          total={galleryImages.length}
          labels={labels}
          onPrev={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
          onSelect={goTo}
        />
      </div>
    </m.section>
  );
}

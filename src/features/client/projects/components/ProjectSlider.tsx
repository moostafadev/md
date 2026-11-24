"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

import { COVER_FRAME, COVER_SIZES } from "../constants";
import { useSlider } from "../hooks/useSlider";
import { formatTemplate } from "../lib";
import type { ProjectSliderProps } from "../types";
import { SliderControls } from "./SliderControls";

export function ProjectSlider({
  images,
  title,
  labels,
  priority = false,
}: ProjectSliderProps) {
  const {
    frameRef,
    index,
    dragX,
    dragging,
    goTo,
    handleKeyDown,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
  } = useSlider(images.length);

  const trackStyle = {
    "--i": index,
    "--d": `${dragX}px`,
  } as CSSProperties;

  return (
    <section
      ref={frameRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${labels.gallery}: ${title}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`group ${COVER_FRAME} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`}
    >
      <ul
        style={trackStyle}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={`relative h-full w-full touch-pan-y select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {images.map((src, position) => (
          <li
            key={src}
            aria-roledescription="slide"
            aria-hidden={position !== index}
            style={{ "--p": position } as CSSProperties}
            className={`absolute inset-0 translate-x-[calc((var(--p)-var(--i))*(100%+2px)+var(--d))] will-change-transform rtl:translate-x-[calc((var(--i)-var(--p))*(100%+2px)+var(--d))] motion-reduce:transition-none ${
              dragging
                ? "transition-none"
                : "transition-transform duration-300 ease-out"
            }`}
          >
            <Image
              src={src}
              alt={formatTemplate(labels.imageAlt, {
                title,
                index: position + 1,
              })}
              fill
              priority={priority && position === 0}
              sizes={COVER_SIZES}
              draggable={false}
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <SliderControls
        index={index}
        total={images.length}
        labels={labels}
        onPrev={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        onSelect={goTo}
      />
    </section>
  );
}

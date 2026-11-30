"use client";

import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/shared/i18n/config";

import { getPosterFontFamily } from "./fonts";
import { PosterRenderer } from "./PosterRenderer";
import {
  POSTER_SIZE,
  getPosterLabels,
  type PosterAppearance,
  type PosterContent,
  type PosterTemplateKey,
} from "./types";

export type PosterCanvasProps = PosterContent & {
  template: PosterTemplateKey;
  locale: Locale;
  appearance: PosterAppearance;
  themeColor: string;
};

export function PosterCanvas({
  template,
  locale,
  appearance,
  themeColor,
  ...content
}: PosterCanvasProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const updateScale = () => {
      setScale(frame.clientWidth / POSTER_SIZE.width);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      role="img"
      aria-label={content.title}
      className="relative size-full overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0"
        style={{
          width: POSTER_SIZE.width,
          height: POSTER_SIZE.height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          visibility: scale > 0 ? "visible" : "hidden",
        }}
      >
        <PosterRenderer
          template={template}
          locale={locale}
          appearance={appearance}
          themeColor={themeColor}
          labels={getPosterLabels(locale)}
          fontFamily={getPosterFontFamily(locale)}
          {...content}
        />
      </div>
    </div>
  );
}

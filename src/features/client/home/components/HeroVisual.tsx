"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

import { Card } from "@/components/custom/card";
import { Logo } from "@/components/custom/logo";

import type { HeroVisualProps } from "../types";

const SKELETON_ROWS = ["w-3/4", "w-full", "w-5/6", "w-2/3"] as const;

const WINDOW_DOTS = ["bg-danger", "bg-warning", "bg-success"] as const;

type LayerProps = {
  depth: number;
  className?: string;
  children?: ReactNode;
};

type ChipProps = {
  label: string;
  delay: number;
  dotClassName: string;
};

function Layer({ depth, className = "", children }: LayerProps) {
  const style: CSSProperties = {
    translate: `calc(var(--px, 0) * ${depth * 2}px) calc(var(--py, 0) * ${depth * 2}px)`,
  };

  return (
    <div style={style} className={`hero-layer ${className}`}>
      {children}
    </div>
  );
}

function Chip({ label, delay, dotClassName }: ChipProps) {
  return (
    <div
      className="hero-float surface flex items-center gap-2 border-2 border-edge px-3 py-1.5 text-xs font-semibold edge-shadow"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className={`size-2 ${dotClassName}`} />
      {label}
    </div>
  );
}

export function HeroVisual({ labels }: HeroVisualProps) {
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const { style } = event.currentTarget;
    const rect = event.currentTarget.getBoundingClientRect();

    style.setProperty(
      "--px",
      String((event.clientX - rect.left) / rect.width - 0.5),
    );
    style.setProperty(
      "--py",
      String((event.clientY - rect.top) / rect.height - 0.5),
    );
  };

  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <div
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="hero-pop relative mx-auto aspect-[5/4] w-full max-w-md md:max-w-none"
    >
      <Layer
        depth={14}
        className="absolute inset-x-4 bottom-8 top-8 sm:inset-x-8"
      >
        <Card className="flex h-full flex-col overflow-hidden">
          <div className="flex items-center gap-2 border-b-2 border-edge bg-secondary px-3 py-2">
            {WINDOW_DOTS.map((dot) => (
              <span key={dot} className={`size-2.5 ${dot}`} />
            ))}

            <Logo size="sm" className="ms-auto" />
          </div>

          <div className="flex flex-1 flex-col gap-3 p-5">
            <div className="flex h-16 items-center border border-primary/30 bg-primary/10 px-4">
              <span className="text-sm font-semibold text-primary">
                {labels.status}

                <span className="hero-blink ms-1 inline-block h-4 w-0.5 bg-primary align-middle" />
              </span>
            </div>

            {SKELETON_ROWS.map((width, index) => (
              <div
                key={width}
                className={`h-2.5 animate-pulse bg-muted ${width}`}
                style={{ animationDelay: `${index * 200}ms` }}
              />
            ))}

            <div className="mt-auto grid grid-cols-2 gap-3">
              <div className="h-10 animate-pulse bg-secondary" />

              <div
                className="h-10 animate-pulse bg-primary/20"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        </Card>
      </Layer>

      <Layer depth={26} className="absolute -inset-s-1 top-1">
        <Chip label={labels.fast} delay={0} dotClassName="bg-success" />
      </Layer>

      <Layer depth={22} className="absolute -inset-e-1 top-1/2">
        <Chip label={labels.seo} delay={900} dotClassName="bg-primary" />
      </Layer>

      <Layer depth={30} className="absolute -inset-s-2 bottom-2">
        <Chip label={labels.bilingual} delay={1800} dotClassName="bg-warning" />
      </Layer>
    </div>
  );
}

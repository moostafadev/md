"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import { Card } from "@/components/custom/card";
import { Logo } from "@/components/custom/logo";

import type { HeroVisualProps } from "../types";

const SPRING = { stiffness: 120, damping: 18, mass: 0.4 };

const SKELETON_ROWS = ["w-3/4", "w-full", "w-5/6", "w-2/3"] as const;

const WINDOW_DOTS = ["bg-danger", "bg-warning", "bg-success"] as const;

type LayerProps = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  className?: string;
  children?: ReactNode;
};

type ChipProps = {
  label: string;
  delay: number;
  dotClassName: string;
};

function Layer({ x, y, depth, className, children }: LayerProps) {
  const translateX = useTransform(x, [-0.5, 0.5], [-depth, depth]);
  const translateY = useTransform(y, [-0.5, 0.5], [-depth, depth]);

  return (
    <motion.div style={{ x: translateX, y: translateY }} className={className}>
      {children}
    </motion.div>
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
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, SPRING);
  const y = useSpring(pointerY, SPRING);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto aspect-[5/4] w-full max-w-md md:max-w-none"
    >
      <Layer
        x={x}
        y={y}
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

      <Layer x={x} y={y} depth={26} className="absolute -inset-s-1 top-1">
        <Chip label={labels.fast} delay={0} dotClassName="bg-success" />
      </Layer>

      <Layer x={x} y={y} depth={22} className="absolute -inset-e-1 top-1/2">
        <Chip label={labels.seo} delay={900} dotClassName="bg-primary" />
      </Layer>

      <Layer x={x} y={y} depth={30} className="absolute -inset-s-2 bottom-2">
        <Chip label={labels.bilingual} delay={1800} dotClassName="bg-warning" />
      </Layer>
    </motion.div>
  );
}

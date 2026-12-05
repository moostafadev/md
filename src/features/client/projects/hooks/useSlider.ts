"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import { SLIDE_TRANSITION } from "../motion";

const DRAG_START = 6;
const SWIPE_RATIO = 0.18;
const EDGE_RESISTANCE = 0.35;

export function useSlider(total: number) {
  const shouldReduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLElement>(null);
  const origin = useRef<number | null>(null);
  const rawDelta = useRef(0);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const position = useMotionValue(0);
  const dragX = useMotionValue(0);
  const dragOffset = useTransform(dragX, (value) => `${value}px`);

  const transition = shouldReduceMotion ? { duration: 0 } : SLIDE_TRANSITION;

  const isRtl = () =>
    frameRef.current
      ? getComputedStyle(frameRef.current).direction === "rtl"
      : false;

  const goTo = (target: number) => {
    const next = Math.max(0, Math.min(target, total - 1));

    setIndex(next);
    animate(position, next, transition);
  };

  const isForward = (delta: number) => (isRtl() ? delta > 0 : delta < 0);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    origin.current = event.clientX;
    rawDelta.current = 0;
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (origin.current === null) return;

    const delta = event.clientX - origin.current;

    if (!dragging) {
      if (Math.abs(delta) < DRAG_START) return;

      dragX.stop();
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    rawDelta.current = delta;

    const forward = isForward(delta);
    const blocked = forward ? index === total - 1 : index === 0;

    dragX.set(blocked ? delta * EDGE_RESISTANCE : delta);
  };

  const finishDrag = () => {
    if (origin.current === null) return;

    origin.current = null;

    if (!dragging) return;

    const width = frameRef.current?.clientWidth ?? 0;
    const delta = rawDelta.current;

    if (Math.abs(delta) > width * SWIPE_RATIO) {
      goTo(index + (isForward(delta) ? 1 : -1));
    }

    setDragging(false);
    animate(dragX, 0, transition);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();

    const forward = (event.key === "ArrowRight") !== isRtl();

    goTo(index + (forward ? 1 : -1));
  };

  return {
    frameRef,
    index,
    position,
    dragOffset,
    dragging,
    goTo,
    handleKeyDown,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp: finishDrag,
    handlePointerCancel: finishDrag,
  };
}

"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { TooltipProps, TooltipSide } from "./types";

type FixedTooltipSide = Exclude<TooltipSide, "auto">;

const oppositeSide: Record<FixedTooltipSide, FixedTooltipSide> = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right",
};

const arrowPositions: Record<FixedTooltipSide, string> = {
  top: "left-1/2 top-full -translate-x-1/2 -translate-y-1/2",
  right: "right-full top-1/2 -translate-y-1/2 translate-x-1/2",
  bottom: "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2",
  left: "left-full top-1/2 -translate-y-1/2 -translate-x-1/2",
};

export default function Tooltip({
  children,
  content,
  side = "top",
  className = "",
  focusable = true,
}: TooltipProps) {
  const tooltipId = useId();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unmountTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openFrameRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const [resolvedSide, setResolvedSide] = useState<FixedTooltipSide>(side === "auto" ? "top" : side);

  const cancelClose = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (unmountTimeoutRef.current) {
      clearTimeout(unmountTimeoutRef.current);
      unmountTimeoutRef.current = null;
    }
    if (openFrameRef.current !== null) {
      cancelAnimationFrame(openFrameRef.current);
      openFrameRef.current = null;
    }
  }, []);

  const open = useCallback(() => {
    if (!canHover) return;
    cancelClose();
    setIsMounted(true);
    openFrameRef.current = requestAnimationFrame(() => {
      if (hoveredRef.current || focusedRef.current) setIsOpen(true);
    });
  }, [canHover, cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimeoutRef.current = setTimeout(() => {
      if (!hoveredRef.current && !focusedRef.current) {
        setIsOpen(false);
        unmountTimeoutRef.current = setTimeout(() => setIsMounted(false), 150);
      }
    }, 100);
  }, [cancelClose]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateCanHover = () => setCanHover(mediaQuery.matches);
    updateCanHover();
    mediaQuery.addEventListener("change", updateCanHover);
    return () => mediaQuery.removeEventListener("change", updateCanHover);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const updatePosition = () => {
      const trigger = triggerRef.current?.getBoundingClientRect();
      const tooltip = tooltipRef.current?.getBoundingClientRect();
      if (!trigger || !tooltip) return;

      const gap = 8;
      const availableSpace: Record<FixedTooltipSide, number> = {
        top: trigger.top,
        right: window.innerWidth - trigger.right,
        bottom: window.innerHeight - trigger.bottom,
        left: trigger.left,
      };
      const preferred = side === "auto" ? (availableSpace.top >= availableSpace.bottom ? "top" : "bottom") : side;
      const required = preferred === "top" || preferred === "bottom" ? tooltip.height + gap : tooltip.width + gap;
      const fallback = oppositeSide[preferred];
      const resolved = availableSpace[preferred] < required && availableSpace[fallback] > availableSpace[preferred] ? fallback : preferred;

      let top = trigger.top + (trigger.height - tooltip.height) / 2;
      let left = trigger.left + (trigger.width - tooltip.width) / 2;
      if (resolved === "top") top = trigger.top - tooltip.height - gap;
      if (resolved === "right") left = trigger.right + gap;
      if (resolved === "bottom") top = trigger.bottom + gap;
      if (resolved === "left") left = trigger.left - tooltip.width - gap;

      setResolvedSide(resolved);
      setPosition({
        top: Math.max(8, Math.min(top, window.innerHeight - tooltip.height - 8)),
        left: Math.max(8, Math.min(left, window.innerWidth - tooltip.width - 8)),
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isMounted, side]);
  useEffect(() => cancelClose, [cancelClose]);

  return (
    <>
      <span
        ref={triggerRef}
        tabIndex={focusable ? 0 : -1}
        aria-describedby={focusable && isOpen ? tooltipId : undefined}
        className="relative inline-flex w-fit items-center"
        onMouseEnter={() => {
          hoveredRef.current = true;
          open();
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          scheduleClose();
        }}
        onFocus={() => {
          focusedRef.current = true;
          open();
        }}
        onBlur={() => {
          focusedRef.current = false;
          scheduleClose();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            hoveredRef.current = false;
            focusedRef.current = false;
            cancelClose();
            setIsOpen(false);
            unmountTimeoutRef.current = setTimeout(() => setIsMounted(false), 150);
          }
        }}
      >
        {children}
      </span>
      {canHover && isMounted && typeof document !== "undefined" && createPortal(
        <div
          ref={tooltipRef}
          id={tooltipId}
          role="tooltip"
          style={{
            position: "fixed",
            top: position?.top ?? 0,
            left: position?.left ?? 0,
            visibility: position ? "visible" : "hidden",
          }}
          className={`z-[9999] max-w-64 border border-border bg-card px-2.5 py-1.5 text-center text-xs font-medium text-foreground transition-[opacity,transform] duration-150 ${isOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"} ${className}`}
        >
          {content}
          <span aria-hidden="true" className={`absolute size-2 rotate-45 border-border bg-card ${arrowPositions[resolvedSide]}`} />
        </div>,
        document.body,
      )}
    </>
  );
}

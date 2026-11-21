"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/custom/button";
import type { CarouselProps } from "./types";

export default function Carousel({
  children,
  showArrows = true,
  className = "",
  autoPlay = false,
  autoPlayInterval = 4000,
  pauseOnHover = true,
  loop = false,
}: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => {
      const items = Array.from(container.children) as HTMLElement[];
      if (!items.length) return;
      const gap = Number.parseFloat(getComputedStyle(container).gap || "0");
      const visible = Math.max(1, Math.round((container.clientWidth + gap) / (items[0].getBoundingClientRect().width + gap)));
      setVisibleItems(visible);
      setTotalItems(items.length);
      setCurrentIndex((index) => Math.min(index, Math.max(0, items.length - visible)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect();
  }, [children]);

  const maxIndex = Math.max(0, totalItems - visibleItems);

  const scrollToIndex = useCallback((index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const items = Array.from(container.children) as HTMLElement[];
    if (!items.length) return;
    let nextIndex = index;
    if (loop) {
      if (index > maxIndex) nextIndex = 0;
      if (index < 0) nextIndex = maxIndex;
    } else {
      nextIndex = Math.max(0, Math.min(index, maxIndex));
    }
    const gap = Number.parseFloat(getComputedStyle(container).gap || "0");
    const step = items[0].getBoundingClientRect().width + gap;
    container.scrollTo({ left: nextIndex * step, behavior: "smooth" });
    setCurrentIndex(nextIndex);
  }, [loop, maxIndex]);

  useEffect(() => {
    if (!autoPlay || (pauseOnHover && isHovering) || totalItems <= visibleItems) return;
    const timer = window.setInterval(() => scrollToIndex(currentIndex >= maxIndex ? (loop ? 0 : maxIndex) : currentIndex + 1), autoPlayInterval);
    return () => window.clearInterval(timer);
  }, [autoPlay, autoPlayInterval, pauseOnHover, isHovering, totalItems, visibleItems, currentIndex, maxIndex, loop, scrollToIndex]);

  return (
    <div className={`relative w-full ${className}`} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
      <div ref={containerRef} className="flex w-full gap-3 overflow-x-auto scroll-smooth py-1 lg:gap-4">
        {children}
      </div>
      {totalItems > visibleItems && (
        <div className="mt-4 flex items-center justify-center gap-3">
          {showArrows && (
            <Button type="button" variant="soft" color="SECONDARY" size="icon" onClick={() => scrollToIndex(currentIndex - 1)} disabled={!loop && currentIndex <= 0} aria-label="Previous items" className="size-8">
              <ChevronLeft className="size-4" />
            </Button>
          )}
          {maxIndex > 0 && (
            <div className="h-1 w-16 overflow-hidden bg-border sm:w-20">
              <div className="h-full bg-primary transition-all duration-300" style={{ width: `${((currentIndex + 1) / (maxIndex + 1)) * 100}%` }} />
            </div>
          )}
          {showArrows && (
            <Button type="button" variant="soft" color="SECONDARY" size="icon" onClick={() => scrollToIndex(currentIndex + 1)} disabled={!loop && currentIndex >= maxIndex} aria-label="Next items" className="size-8">
              <ChevronRight className="size-4" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

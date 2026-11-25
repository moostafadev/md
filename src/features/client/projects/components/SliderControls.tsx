import { ChevronLeft, ChevronRight } from "lucide-react";

import { formatTemplate } from "../lib";
import type { SliderControlsProps } from "../types";

const ARROW =
  "absolute top-1/2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center border border-border bg-card/80 text-foreground backdrop-blur-sm transition-[opacity,background-color,color] duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100";

export function SliderControls({
  index,
  total,
  labels,
  onPrev,
  onNext,
  onSelect,
}: SliderControlsProps) {
  return (
    <>
      <span
        aria-live="polite"
        className="absolute inset-e-2 top-2 border border-border bg-card/80 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-foreground backdrop-blur-sm"
      >
        {index + 1} / {total}
      </span>

      {index > 0 && (
        <button
          type="button"
          onClick={onPrev}
          aria-label={labels.previous}
          className={`${ARROW} inset-s-2`}
        >
          <ChevronLeft aria-hidden="true" className="size-3.5 rtl:rotate-180" />
        </button>
      )}

      {index < total - 1 && (
        <button
          type="button"
          onClick={onNext}
          aria-label={labels.next}
          className={`${ARROW} inset-e-2`}
        >
          <ChevronRight
            aria-hidden="true"
            className="size-3.5 rtl:rotate-180"
          />
        </button>
      )}

      <div className="absolute inset-x-0 bottom-2 flex justify-center">
        <div className="flex items-center gap-1 border border-border bg-card/80 px-1.5 py-1 backdrop-blur-sm">
          {Array.from({ length: total }, (_, position) => (
            <button
              key={position}
              type="button"
              onClick={() => onSelect(position)}
              aria-label={formatTemplate(labels.goToImage, {
                index: position + 1,
              })}
              aria-current={position === index}
              className={`h-1 cursor-pointer transition-[width,background-color] duration-200 ${
                position === index
                  ? "w-3 bg-primary"
                  : "w-1 bg-muted-foreground/50 hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}

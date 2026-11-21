"use client";

import { memo } from "react";
import { ChevronDown } from "lucide-react";

import { useAccordion } from "./Main";
import type { AccordionItemProps } from "./types";

function AccordionItem({
  value,
  trigger,
  children,
  className = "",
  triggerClassName = "",
  contentClassName = "",
  disabled = false,
}: AccordionItemProps) {
  const { toggle, isOpen } = useAccordion();
  const open = isOpen(value);

  return (
    <div className={`surface overflow-hidden border-2 border-(--edge) ${className}`}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => toggle(value)}
        aria-expanded={open}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 p-3 text-start transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60 sm:p-4 ${triggerClassName}`}
      >
        <div className="min-w-0 flex-1">{trigger}</div>
        <ChevronDown
          className={`size-4 shrink-0 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180 text-primary" : ""}`}
        />
      </button>

      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className={`border-t border-border bg-background/50 ${contentClassName}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(AccordionItem);

"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/custom/button";
import type { DialogOptions } from "./types";

interface DialogProps extends DialogOptions {
  onClose: () => void;
}

const sizes = {
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export default function Dialog({ title, children, size = "md", onClose }: DialogProps) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div onMouseDown={onClose} className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm">
      <div onMouseDown={(event) => event.stopPropagation()} className={`relative w-full ${sizes[size]} border border-border bg-card p-4 edge-shadow sm:p-6`}>
        {title && (
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-bold text-foreground">{title}</h2>
            <Button type="button" onClick={onClose} size="icon" color="NEUTRAL" variant="ghost" aria-label="Close dialog">
              <X className="size-4" />
            </Button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

import { Hourglass } from "lucide-react";

import type { SoonOverlayProps } from "../types";

export function SoonOverlay({ label, dimmed = false }: SoonOverlayProps) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center ${
        dimmed ? "bg-background/60 backdrop-blur-[2px]" : ""
      }`}
    >
      <span className="flex -rotate-3 items-center gap-2 border-2 border-edge bg-primary px-4 py-1.5 text-sm font-bold text-primary-foreground edge-shadow">
        <Hourglass
          aria-hidden="true"
          className="size-4 animate-pulse motion-reduce:animate-none"
        />
        {label}
      </span>
    </div>
  );
}

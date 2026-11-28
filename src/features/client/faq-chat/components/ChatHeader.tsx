import { RotateCcw, X } from "lucide-react";

import { Button } from "@/components/custom/button";

import type { ChatHeaderProps } from "../types";
import { BotAvatar } from "./BotAvatar";

export function ChatHeader({ labels, onRestart, onClose }: ChatHeaderProps) {
  return (
    <header className="relative flex items-center gap-3 border-b-2 border-edge bg-accent px-3 pb-3 pt-5 md:pt-3">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-1.5 mx-auto h-1 w-10 bg-foreground/20 md:hidden"
      />

      <BotAvatar className="size-11" online />

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-base font-bold leading-6">
          {labels.title}
        </h2>
        <p className="truncate text-xs leading-5 text-muted-foreground">
          {labels.subtitle}
        </p>
      </div>

      <Button
        size="icon"
        variant="ghost"
        aria-label={labels.restart}
        onClick={onRestart}
        className="size-9!"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
      </Button>

      <Button
        size="icon"
        variant="ghost"
        aria-label={labels.close}
        onClick={onClose}
        className="size-9!"
      >
        <X aria-hidden="true" className="size-4" />
      </Button>
    </header>
  );
}

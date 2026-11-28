"use client";

import { MessageCircle, X } from "lucide-react";

import { Button } from "@/components/custom/button";

import type { ChatLauncherProps } from "../types";

const ICON_CLASS =
  "absolute inset-0 size-6 transition-[opacity,rotate,scale] duration-150 motion-reduce:transition-none";

const HIDDEN_OPEN = "scale-60 -rotate-90 opacity-0";

const HIDDEN_CLOSE = "scale-60 rotate-90 opacity-0";

export function ChatLauncher({
  open,
  label,
  attention,
  buttonRef,
  onToggle,
  onPreload,
}: ChatLauncherProps) {
  return (
    <Button
      ref={buttonRef}
      size="icon"
      shadow
      aria-label={label}
      aria-expanded={open}
      onClick={onToggle}
      onPointerEnter={onPreload}
      onFocus={onPreload}
      className="fixed inset-e-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-40 size-14! md:inset-e-6 md:bottom-6"
    >
      <span aria-hidden="true" className="relative flex size-6">
        <MessageCircle
          className={`${ICON_CLASS} ${open ? HIDDEN_CLOSE : ""}`}
        />

        <X className={`${ICON_CLASS} ${open ? "" : HIDDEN_OPEN}`} />
      </span>

      {attention && !open && (
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -inset-e-1.5 flex size-4"
        >
          <span className="absolute inline-flex size-full animate-ping bg-warning opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex size-full border-2 border-edge bg-warning" />
        </span>
      )}
    </Button>
  );
}

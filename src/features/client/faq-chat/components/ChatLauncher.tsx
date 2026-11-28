"use client";

import { MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/custom/button";

import { FAQ_CHAT_MOTION } from "../constants";
import type { ChatLauncherProps } from "../types";

export function ChatLauncher({
  open,
  label,
  attention,
  buttonRef,
  onToggle,
  onPreload,
}: ChatLauncherProps) {
  const Icon = open ? X : MessageCircle;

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
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={open ? "close" : "open"}
          aria-hidden="true"
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={FAQ_CHAT_MOTION.icon}
          className="flex"
        >
          <Icon className="size-6" />
        </motion.span>
      </AnimatePresence>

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

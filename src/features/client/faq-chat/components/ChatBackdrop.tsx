"use client";

import { AnimatePresence, motion } from "motion/react";

import { FAQ_CHAT_MOTION } from "../constants";
import type { ChatBackdropProps } from "../types";

export function ChatBackdrop({ open, onClose }: ChatBackdropProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="backdrop"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={FAQ_CHAT_MOTION.backdrop}
          onClick={onClose}
          className="fixed inset-0 z-55 touch-none bg-black/50 md:hidden"
        />
      )}
    </AnimatePresence>
  );
}

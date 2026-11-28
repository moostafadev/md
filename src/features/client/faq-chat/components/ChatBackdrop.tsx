"use client";

import { motion } from "motion/react";

import { FAQ_CHAT_MOTION } from "../constants";
import type { ChatBackdropProps } from "../types";

export function ChatBackdrop({ open, onClose }: ChatBackdropProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: open ? 1 : 0 }}
      transition={FAQ_CHAT_MOTION.backdrop}
      onClick={onClose}
      className={`fixed inset-0 z-55 bg-black/50 backdrop-blur-[2px] md:hidden ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    />
  );
}

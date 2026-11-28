"use client";

import { motion } from "motion/react";

import { FAQ_CHAT_MOTION } from "../constants";
import type { TypingIndicatorProps } from "../types";
import { BotAvatar } from "./BotAvatar";

const DOTS = [0, 1, 2];

export function TypingIndicator({ label }: TypingIndicatorProps) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={FAQ_CHAT_MOTION.message}
      className="flex items-end gap-2 self-start"
    >
      <BotAvatar />

      <span className="flex items-center gap-1.5 border-2 border-edge bg-card px-4 py-3.5 shadow-[3px_3px_0_0_var(--edge)] rtl:shadow-[-3px_3px_0_0_var(--edge)]">
        {DOTS.map((dot) => (
          <motion.span
            key={dot}
            aria-hidden="true"
            className="size-2 bg-primary"
            animate={{ y: [0, -5, 0], opacity: [0.35, 1, 0.35] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: dot * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}

        <span className="sr-only">{label}</span>
      </span>
    </motion.div>
  );
}

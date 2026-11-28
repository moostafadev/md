"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

import { FAQ_CHAT_MOTION } from "../constants";
import type { QuestionChipsProps } from "../types";

export function QuestionChips({
  questions,
  disabled,
  label,
  onAsk,
}: QuestionChipsProps) {
  return (
    <ul aria-label={label} className="flex flex-col gap-2">
      {questions.map((faq, index) => (
        <motion.li
          key={faq.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...FAQ_CHAT_MOTION.message, delay: index * 0.04 }}
        >
          <button
            type="button"
            disabled={disabled}
            onClick={() => onAsk(faq)}
            className="interactive focus-ring flex w-full cursor-pointer items-center gap-3 border-2 border-edge border-s-4 border-s-primary bg-card px-3 py-2.5 text-start text-sm font-medium leading-6 transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            <span className="min-w-0 flex-1 wrap-break-word">
              {faq.question}
            </span>

            <ChevronRight
              aria-hidden="true"
              className="size-4 shrink-0 text-primary rtl:rotate-180"
            />
          </button>
        </motion.li>
      ))}
    </ul>
  );
}

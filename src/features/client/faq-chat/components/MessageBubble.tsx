"use client";

import { motion } from "motion/react";

import { InlineText } from "@/components/blog/InlineText";
import { ButtonLink } from "@/components/custom/button";

import { FAQ_CHAT_CONTACT_PATH, FAQ_CHAT_MOTION } from "../constants";
import type { MessageBubbleProps } from "../types";
import { BotAvatar } from "./BotAvatar";

const BUBBLE_SHADOW =
  "shadow-[3px_3px_0_0_var(--edge)] rtl:shadow-[-3px_3px_0_0_var(--edge)]";

export function MessageBubble({
  message,
  labels,
  onContact,
}: MessageBubbleProps) {
  const isBot = message.role === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={FAQ_CHAT_MOTION.message}
      className={`flex max-w-[88%] items-end gap-2 ${
        isBot ? "self-start" : "self-end"
      }`}
    >
      {isBot && <BotAvatar />}

      <div className="flex min-w-0 flex-col items-start gap-2.5">
        <p
          className={`wrap-break-word border-2 border-edge px-3.5 py-2.5 text-sm leading-7 ${BUBBLE_SHADOW} ${
            isBot
              ? "bg-card text-card-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          <span className="sr-only">
            {isBot ? labels.botLabel : labels.youLabel}:{" "}
          </span>

          {isBot ? <InlineText text={message.text} /> : message.text}
        </p>

        {message.action === "contact" && (
          <ButtonLink
            href={FAQ_CHAT_CONTACT_PATH}
            color="MAIN"
            size="sm"
            shadow
            onClick={onContact}
          >
            {labels.contactCta}
          </ButtonLink>
        )}
      </div>
    </motion.div>
  );
}

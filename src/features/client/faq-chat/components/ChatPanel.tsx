"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import type { Variants } from "motion/react";

import { FAQ_CHAT_MOTION } from "../constants";
import { getFaqChatLabels } from "../content";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { useFaqChat } from "../hooks/useFaqChat";
import type { ChatPanelProps } from "../types";
import { ChatBackdrop } from "./ChatBackdrop";
import { ChatFooter } from "./ChatFooter";
import { ChatHeader } from "./ChatHeader";
import { MessageList } from "./MessageList";

const PANEL_VARIANTS: Variants = {
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: FAQ_CHAT_MOTION.open,
  },
  closed: {
    opacity: 0,
    y: 32,
    scale: 0.94,
    transition: FAQ_CHAT_MOTION.close,
  },
};

const PANEL_CLASS =
  "card-shadow fixed inset-x-0 bottom-0 z-60 flex h-[min(85dvh,40rem)] origin-bottom flex-col overflow-hidden border-2 border-edge bg-card pb-[env(safe-area-inset-bottom)] text-card-foreground outline-none max-md:border-x-0 max-md:border-b-0 max-md:shadow-none md:inset-x-auto md:inset-e-6 md:bottom-24 md:h-136 md:max-h-[calc(100dvh-8rem)] md:w-96 md:origin-bottom-right md:rtl:origin-bottom-left";

const HIDDEN_CLASS = "invisible transition-[visibility] delay-200 duration-0";

export function ChatPanel({ locale, open, onClose }: ChatPanelProps) {
  const labels = getFaqChatLabels(locale);
  const chat = useFaqChat({ locale, labels });
  const panelRef = useRef<HTMLElement>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;

    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <>
      <ChatBackdrop open={open} onClose={onClose} />

      <motion.section
        ref={panelRef}
        role="dialog"
        aria-label={labels.title}
        tabIndex={-1}
        inert={!open}
        initial="closed"
        animate={open ? "open" : "closed"}
        variants={PANEL_VARIANTS}
        className={`${PANEL_CLASS} ${open ? "visible" : HIDDEN_CLASS}`}
      >
        <ChatHeader
          labels={labels}
          onRestart={chat.restart}
          onClose={onClose}
        />

        <MessageList
          messages={chat.messages}
          typing={chat.typing}
          labels={labels}
          onContact={onClose}
        />

        <ChatFooter
          status={chat.status}
          labels={labels}
          hasFaqs={chat.hasFaqs}
          categories={chat.categories}
          category={chat.category}
          questions={chat.questions}
          typing={chat.typing}
          onSelectCategory={chat.selectCategory}
          onAsk={chat.ask}
          onNotFound={chat.askNotFound}
          onRetry={chat.retry}
        />
      </motion.section>
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

import type { MessageListProps } from "../types";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

export function MessageList({
  messages,
  typing,
  labels,
  onContact,
}: MessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, typing, reducedMotion]);

  return (
    <div
      ref={containerRef}
      role="log"
      aria-live="polite"
      aria-label={labels.log}
      className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-muted/40 p-4 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]"
    >
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          labels={labels}
          onContact={onContact}
        />
      ))}

      {typing && <TypingIndicator label={labels.typing} />}
    </div>
  );
}

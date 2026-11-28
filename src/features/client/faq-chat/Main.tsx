"use client";

import { lazy, Suspense, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

import { ChatLauncher } from "./components/ChatLauncher";
import { getFaqChatLabels } from "./content";
import type { FaqChatProps } from "./types";

const loadPanel = () =>
  import("./components/ChatPanel").then((module) => ({
    default: module.ChatPanel,
  }));

const ChatPanel = lazy(loadPanel);

export function FaqChat({ locale }: FaqChatProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const labels = getFaqChatLabels(locale);

  const handleToggle = () => {
    setMounted(true);
    setOpen((current) => !current);
  };

  const handleClose = () => {
    setOpen(false);
    launcherRef.current?.focus({ preventScroll: true });
  };

  return (
    <MotionConfig reducedMotion="user">
      <ChatLauncher
        open={open}
        label={labels.launcher}
        attention={!mounted}
        buttonRef={launcherRef}
        onToggle={handleToggle}
        onPreload={loadPanel}
      />

      {mounted && (
        <Suspense fallback={null}>
          <ChatPanel locale={locale} open={open} onClose={handleClose} />
        </Suspense>
      )}
    </MotionConfig>
  );
}

"use client";

import { useRef, useState } from "react";
import { Share2, X } from "lucide-react";

import { Button } from "@/components/custom/button";

import { SHARE_SHOW_AFTER_PX } from "./constants";
import { CopyLinkButton } from "./CopyLinkButton";
import { ShareLinks } from "./ShareLinks";
import type { PostShareProps } from "./types";
import { useDismiss } from "./useDismiss";
import { useScrollProgress } from "./useScrollProgress";

export function PostShare({ url, title, labels }: PostShareProps) {
  const { barRef, visible } = useScrollProgress(SHARE_SHOW_AFTER_PX);
  const [open, setOpen] = useState(false);
  const dockRef = useRef<HTMLElement>(null);

  const expanded = open && visible;
  const close = () => setOpen(false);

  useDismiss(dockRef, expanded, close);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-[calc(var(--mobile-nav-height,calc(4.25rem+env(safe-area-inset-bottom)))+1rem)] z-30 flex justify-start px-4 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:bottom-6 md:justify-center print:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <aside
        ref={dockRef}
        aria-label={labels.shareTitle}
        inert={!visible}
        className={`surface card-shadow relative flex max-w-[calc(100vw-6rem)] items-center overflow-hidden border-2 border-edge p-1.5 md:max-w-none md:gap-1 md:pt-2.5 ${
          expanded ? "max-md:pt-2.5" : ""
        } ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <span
          ref={barRef}
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 origin-left bg-primary [--progress:0] scale-x-(--progress) rtl:origin-right ${
            expanded ? "" : "max-md:hidden"
          }`}
        />

        <Button
          size="icon"
          color="SECONDARY"
          variant="ghost"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={expanded}
          aria-label={labels.shareTitle}
          title={labels.shareTitle}
          className="size-10! md:hidden"
        >
          {expanded ? (
            <X aria-hidden="true" className="size-[18px]" />
          ) : (
            <Share2 aria-hidden="true" className="size-[18px]" />
          )}
        </Button>

        <div
          className={`grid min-w-0 transition-[grid-template-columns,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:grid-cols-[1fr] ${
            expanded
              ? "grid-cols-[minmax(0,1fr)]"
              : "grid-cols-[0fr] max-md:invisible"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1 overflow-hidden">
            <span aria-hidden="true" className="w-0.5 shrink-0 md:hidden" />

            <span className="hidden shrink-0 items-center gap-2 px-2 text-xs font-bold text-primary md:flex">
              <Share2 aria-hidden="true" className="size-4" />
              {labels.shareTitle}
            </span>

            <span
              aria-hidden="true"
              className="mx-1 hidden h-6 w-0.5 shrink-0 bg-border md:block"
            />

            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto overscroll-x-contain">
              <ShareLinks
                url={url}
                title={title}
                shareOn={labels.shareOn}
                onNavigate={close}
              />
            </div>

            <span
              aria-hidden="true"
              className="mx-1 h-6 w-0.5 shrink-0 bg-border"
            />

            <CopyLinkButton url={url} labels={labels} />
          </div>
        </div>
      </aside>
    </div>
  );
}

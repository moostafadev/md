"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";

import { Button } from "@/components/custom/button";
import { useToast } from "@/providers/toast";

import { COPIED_RESET_MS } from "./constants";
import type { CopyLinkButtonProps } from "./types";

export function CopyLinkButton({ url, labels }: CopyLinkButtonProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success(labels.linkCopied);

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(
        () => setCopied(false),
        COPIED_RESET_MS,
      );
    } catch {
      setCopied(false);
      toast.error(labels.copyFailed);
    }
  };

  return (
    <Button
      size="sm"
      color={copied ? "SUCCESS" : "MAIN"}
      onClick={handleCopy}
      aria-label={labels.copyLink}
      title={labels.copyLink}
      className="h-9! shrink-0 px-2.5! font-semibold md:h-10! md:px-3!"
    >
      {copied ? (
        <Check aria-hidden="true" className="size-[18px]" />
      ) : (
        <Link2 aria-hidden="true" className="size-[18px]" />
      )}
      <span className="hidden md:inline">
        {copied ? labels.linkCopied : labels.copyLink}
      </span>
    </Button>
  );
}

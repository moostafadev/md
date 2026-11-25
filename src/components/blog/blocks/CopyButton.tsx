"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/custom/button";

import type { ContentLabels } from "../labels";

export default function CopyButton({
  text,
  labels,
}: {
  text: string;
  labels: ContentLabels;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button
      type="button"
      size="xs"
      variant="ghost"
      color="NEUTRAL"
      onClick={handleCopy}
    >
      {copied ? (
        <Check aria-hidden="true" className="size-3.5" />
      ) : (
        <Copy aria-hidden="true" className="size-3.5" />
      )}
      {copied ? labels.copied : labels.copy}
    </Button>
  );
}

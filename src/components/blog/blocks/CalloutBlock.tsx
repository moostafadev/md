import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";

import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

const TONES = {
  info: {
    Icon: Info,
    box: "border-info/40 bg-info/10",
    icon: "text-info",
  },
  success: {
    Icon: CheckCircle2,
    box: "border-success/40 bg-success/10",
    icon: "text-success",
  },
  warning: {
    Icon: TriangleAlert,
    box: "border-warning/40 bg-warning/10",
    icon: "text-warning",
  },
  danger: {
    Icon: AlertCircle,
    box: "border-danger/40 bg-danger/10",
    icon: "text-danger",
  },
} as const;

export function CalloutBlock({ block }: { block: BlockOf<"callout"> }) {
  const tone = TONES[block.tone];

  return (
    <aside className={`flex items-start gap-3 border-2 p-4 ${tone.box}`}>
      <tone.Icon
        aria-hidden="true"
        className={`mt-1 size-5 shrink-0 ${tone.icon}`}
      />
      <div className="flex min-w-0 flex-col gap-1">
        {block.title && (
          <p className="font-semibold">
            <InlineText text={block.title} />
          </p>
        )}
        <p className="leading-7 text-foreground/90">
          <InlineText text={block.text} />
        </p>
      </div>
    </aside>
  );
}

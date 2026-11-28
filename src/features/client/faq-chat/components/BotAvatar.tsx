import { Bot } from "lucide-react";

import type { BotAvatarProps } from "../types";

export function BotAvatar({
  className = "size-8",
  online = false,
}: BotAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center border-2 border-edge bg-accent text-primary ${className}`}
    >
      <Bot className="size-1/2" />

      {online && (
        <span className="absolute -bottom-1 -inset-e-1 size-3 border-2 border-edge bg-success" />
      )}
    </span>
  );
}

import { MessageCircle, Phone } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";

import { TICKETS_CONTENT } from "../content";
import { getCallHref, getWhatsappHref } from "../lib";
import type { TicketContactActionsProps } from "../types";

export function TicketContactActions({
  whatsapp,
  showLabels = false,
}: TicketContactActionsProps) {
  const content = TICKETS_CONTENT.actions;
  const size = showLabels ? "sm" : "icon";
  const labelClassName = showLabels ? undefined : "sr-only";

  return (
    <>
      <span className="hidden pointer-coarse:contents">
        <a
          href={getCallHref(whatsapp)}
          title={showLabels ? undefined : content.call}
          className={getButtonClassName({ color: "INFO", variant: "soft", size })}
        >
          <Phone aria-hidden="true" className="size-4" />
          <span className={labelClassName}>{content.call}</span>
        </a>
      </span>

      <a
        href={getWhatsappHref(whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        title={showLabels ? undefined : content.whatsapp}
        className={getButtonClassName({ color: "SUCCESS", variant: "soft", size })}
      >
        <MessageCircle aria-hidden="true" className="size-4" />
        <span className={labelClassName}>{content.whatsapp}</span>
      </a>
    </>
  );
}

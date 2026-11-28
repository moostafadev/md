import { Tag } from "@/components/custom/tag";

import { TICKET_CLIENT_COLORS } from "../constants";
import { TICKETS_CONTENT } from "../content";
import type { TicketTypeTagProps } from "../types";

export function TicketTypeTag({ clientType }: TicketTypeTagProps) {
  return (
    <Tag
      color={TICKET_CLIENT_COLORS[clientType]}
      variant="outline"
      size="xs"
      className="h-fit"
    >
      {TICKETS_CONTENT.clientTypes[clientType]}
    </Tag>
  );
}

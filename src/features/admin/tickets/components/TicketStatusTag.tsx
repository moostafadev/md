import { Tag } from "@/components/custom/tag";

import { TICKET_STATUS_COLORS } from "../constants";
import { TICKETS_CONTENT } from "../content";
import type { TicketStatusTagProps } from "../types";

export function TicketStatusTag({ status }: TicketStatusTagProps) {
  return (
    <Tag
      color={TICKET_STATUS_COLORS[status]}
      variant="soft"
      size="xs"
      className="h-fit"
    >
      {TICKETS_CONTENT.statuses[status]}
    </Tag>
  );
}

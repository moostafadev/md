import { Button } from "@/components/custom/button";
import { TICKET_MANAGEABLE_STATUSES } from "@/shared/tickets/constants";

import { TICKETS_CONTENT } from "../content";
import type { TicketStatusPickerProps } from "../types";

export function TicketStatusPicker({
  value,
  disabled,
  onChange,
}: TicketStatusPickerProps) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-medium">
        {TICKETS_CONTENT.view.status}
      </legend>

      <div className="grid grid-cols-2 gap-3 p-1.5">
        {TICKET_MANAGEABLE_STATUSES.map((status) => (
          <Button
            key={status}
            type="button"
            variant="card"
            selected={value === status}
            disabled={disabled}
            onClick={() => onChange(status)}
          >
            {TICKETS_CONTENT.statuses[status]}
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

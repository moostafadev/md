import { getTicketFields } from "../lib";
import type { TicketDetailsProps } from "../types";

export function TicketDetails({ ticket }: TicketDetailsProps) {
  const fields = getTicketFields(ticket);

  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {fields.map(({ label, value, ltr }) => (
        <div
          key={label}
          className="flex min-w-0 flex-col gap-1 border-2 border-border p-3"
        >
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="wrap-break-word text-sm font-medium">
            {ltr ? <bdi dir="ltr">{value}</bdi> : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

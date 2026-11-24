"use client";

import { useOptimistic, useTransition } from "react";

import { useToast } from "@/providers/toast";

import { moveServiceAction, toggleServiceAction } from "../actions";
import { applyOptimisticChange } from "../lib";
import type {
  OptimisticAction,
  ServiceActionResult,
  ServicesListProps,
} from "../types";
import { ServiceItem } from "./ServiceItem";

export function ServicesList({ services }: ServicesListProps) {
  const { toast } = useToast();
  const [items, applyChange] = useOptimistic(services, applyOptimisticChange);
  const [pending, startTransition] = useTransition();

  const run = (
    change: OptimisticAction,
    request: () => Promise<ServiceActionResult>,
  ) => {
    startTransition(async () => {
      applyChange(change);

      const result = await request();

      if (!result.ok) toast.error(result.message);
    });
  };

  return (
    <ul className="flex flex-col gap-3 md:gap-4">
      {items.map((service, index) => (
        <li key={service.id}>
          <ServiceItem
            service={service}
            index={index}
            total={items.length}
            disabled={pending}
            onMove={(to) =>
              run({ type: "move", from: index, to }, () =>
                moveServiceAction(service.id, to),
              )
            }
            onToggle={(active) =>
              run({ type: "toggle", id: service.id, active }, () =>
                toggleServiceAction(service.id, active),
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}

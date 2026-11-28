"use client";

import { useOptimistic, useTransition } from "react";

import { useToast } from "@/providers/toast";

import { moveFaqAction, toggleFaqAction } from "../actions";
import { applyOptimisticChange } from "../lib";
import type {
  FaqActionResult,
  FaqsListProps,
  OptimisticAction,
} from "../types";
import { FaqItem } from "./FaqItem";

export function FaqsList({ faqs }: FaqsListProps) {
  const { toast } = useToast();
  const [items, applyChange] = useOptimistic(faqs, applyOptimisticChange);
  const [pending, startTransition] = useTransition();

  const run = (
    change: OptimisticAction,
    request: () => Promise<FaqActionResult>,
  ) => {
    startTransition(async () => {
      applyChange(change);

      const result = await request();

      if (!result.ok) toast.error(result.message);
    });
  };

  return (
    <ul className="flex flex-col gap-3 md:gap-4">
      {items.map((faq, index) => (
        <li key={faq.id}>
          <FaqItem
            faq={faq}
            index={index}
            total={items.length}
            disabled={pending}
            onMove={(to) =>
              run({ type: "move", from: index, to }, () =>
                moveFaqAction(faq.id, to),
              )
            }
            onToggle={(active) =>
              run({ type: "toggle", id: faq.id, active }, () =>
                toggleFaqAction(faq.id, active),
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}

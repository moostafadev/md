"use client";

import { useOptimistic, useTransition } from "react";

import { useToast } from "@/providers/toast";

import { moveProductAction, toggleProductAction } from "../actions";
import { applyProductOptimisticChange } from "../lib";
import type {
  OptimisticAction,
  ProductActionResult,
  ProductsListProps,
} from "../types";
import { ProductItem } from "./ProductItem";

export function ProductsList({ products }: ProductsListProps) {
  const { toast } = useToast();
  const [items, applyChange] = useOptimistic(
    products,
    applyProductOptimisticChange,
  );
  const [pending, startTransition] = useTransition();

  const run = (
    change: OptimisticAction,
    request: () => Promise<ProductActionResult>,
  ) => {
    startTransition(async () => {
      applyChange(change);

      const result = await request();

      if (!result.ok) toast.error(result.message);
    });
  };

  return (
    <ul className="flex flex-col gap-3 md:gap-4">
      {items.map((product, index) => (
        <li key={product.id}>
          <ProductItem
            product={product}
            index={index}
            total={items.length}
            disabled={pending}
            onMove={(to) =>
              run({ type: "move", from: index, to }, () =>
                moveProductAction(product.id, to),
              )
            }
            onToggle={(active) =>
              run({ type: "toggle", id: product.id, active }, () =>
                toggleProductAction(product.id, active),
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}

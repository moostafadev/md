"use client";

import { useFormContext, useWatch } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { FieldCounterProps } from "./types";

export default function FieldCounter<T extends FieldValues>({
  name,
  max,
  min = 0,
  className = "",
}: FieldCounterProps<T>) {
  const { control } = useFormContext<T>();
  const value: unknown = useWatch({ control, name });
  const length = typeof value === "string" ? value.trim().length : 0;

  const tone =
    length === 0
      ? "text-muted-foreground"
      : length > max
        ? "text-danger"
        : length < min
          ? "text-warning"
          : "text-success";

  return (
    <span
      aria-live="polite"
      className={`text-xs font-medium tabular-nums ${tone} ${className}`}
    >
      {length}/{max}
    </span>
  );
}

"use client";

import { Controller, useFormContext } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import { Check } from "@/components/icons";
import type { OptionGridProps } from "./types";

const COLUMNS = {
  1: "",
  2: "sm:grid-cols-2",
} as const;

export default function OptionGrid<T extends FieldValues>({
  name,
  options,
  label,
  rules,
  columns = 2,
  className = "",
  onSelect,
}: OptionGridProps<T>) {
  const { control } = useFormContext<T>();

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div className={`flex flex-col gap-2 ${className}`}>
          <div
            role="group"
            aria-label={label}
            className={`grid gap-3 ${COLUMNS[columns]}`}
          >
            {options.map((option) => {
              const selected = field.value === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    onSelect?.(option.value);
                    field.onChange(option.value);
                  }}
                  className={`relative flex h-full cursor-pointer flex-col items-start gap-1 border-2 p-4 text-start transition-colors duration-200 ${
                    selected
                      ? "border-primary bg-primary/10"
                      : "border-edge bg-card hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  {selected && (
                    <span className="absolute -inset-e-1.5 -top-1.5 flex size-5 items-center justify-center bg-primary text-primary-foreground edge-shadow">
                      <Check className="size-3" />
                    </span>
                  )}
                  <span
                    className={`font-semibold ${selected ? "text-primary" : "text-foreground"}`}
                  >
                    {option.label}
                  </span>
                  {option.description && (
                    <span className="text-sm leading-6 text-muted-foreground">
                      {option.description}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {fieldState.error?.message && (
            <span className="text-xs font-medium text-danger">
              {fieldState.error.message}
            </span>
          )}
        </div>
      )}
    />
  );
}

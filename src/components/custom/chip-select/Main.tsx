"use client";

import { Controller, useFormContext } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { ChipSelectProps } from "./types";

export default function ChipSelect<T extends FieldValues>({
  name,
  options,
  label,
  emptyLabel,
  max = Infinity,
  className = "",
}: ChipSelectProps<T>) {
  const { control } = useFormContext<T>();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selected: string[] = Array.isArray(field.value)
          ? field.value
          : [];

        const toggle = (value: string) => {
          if (selected.includes(value)) {
            field.onChange(selected.filter((item) => item !== value));
            return;
          }

          if (selected.length < max) field.onChange([...selected, value]);
        };

        return (
          <div className={`flex flex-col gap-2 ${className}`}>
            {label && <span className="text-sm font-medium">{label}</span>}

            {options.length === 0 ? (
              <p className="text-xs leading-6 text-muted-foreground">
                {emptyLabel}
              </p>
            ) : (
              <div
                role="group"
                aria-label={label}
                className="flex flex-wrap gap-2"
              >
                {options.map((option) => {
                  const active = selected.includes(option.value);

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggle(option.value)}
                      className={`cursor-pointer border-2 px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-edge bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      }}
    />
  );
}

"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Controller, useFormContext, useFormState } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { SelectProps } from "./types";

export default function Select<T extends FieldValues>({
  name,
  label,
  placeholder = "Select...",
  options,
  className,
  disabled = false,
  onValueChange,
  rules,
  shadow = true,
}: SelectProps<T>) {
  const { control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const error = errors[name];
  const errorMessage = typeof error?.message === "string" && error.message ? error.message : error?.type === "required" ? "This field is required" : undefined;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => {
        const selectedOption = options.find((option) => option.value === field.value);

        return (
          <div ref={containerRef} className={`flex flex-col gap-1 ${className ?? ""}`}>
            {label && <label htmlFor={name} className={`text-sm font-medium ${error ? "text-danger" : "text-foreground"}`}>{label}</label>}
            <div className="relative">
              <button
                id={name}
                type="button"
                disabled={disabled}
                onClick={() => setOpen((previous) => !previous)}
                className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 border-2 border-(--edge) bg-card px-3 py-2 text-sm outline-none transition-all ${shadow ? "field-shadow" : ""} ${error ? "border-danger!" : ""}`}
                aria-haspopup="listbox"
                aria-expanded={open}
              >
                <span className={`truncate text-start ${selectedOption ? "text-foreground" : "text-muted-foreground"}`}>
                  {selectedOption?.label ?? placeholder}
                </span>
                <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
              {open && !disabled && (
                <div role="listbox" className="absolute inset-x-0 top-full z-50 mt-2 max-h-60 overflow-y-auto border border-border bg-card p-1 edge-shadow">
                  {options.map((option) => {
                    const isSelected = option.value === field.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          field.onChange(option.value);
                          field.onBlur();
                          onValueChange?.(option.value);
                          setOpen(false);
                        }}
                        className={`flex min-h-9 w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-start text-sm ${isSelected ? "bg-accent text-accent-foreground" : "hover:bg-accent"}`}
                      >
                        <span className="truncate">{option.label}</span>
                        {isSelected && <Check className="size-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            {errorMessage && <span className="text-xs font-medium text-danger">{errorMessage}</span>}
          </div>
        );
      }}
    />
  );
}

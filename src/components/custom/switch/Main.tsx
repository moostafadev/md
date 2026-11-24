"use client";

import { Controller, useFormContext, useFormState } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { SwitchProps } from "./types";

export default function Switch<T extends FieldValues>({
  name,
  label,
  disabled = false,
  className = "",
  checked,
  onCheckedChange,
  onValueChange,
  shadow = true,
}: SwitchProps<T>) {
  if (checked !== undefined || !name) {
    const value = Boolean(checked);
    const handleChange = () => {
      if (disabled) return;
      const nextValue = !value;
      onCheckedChange?.(nextValue);
      onValueChange?.(nextValue);
    };

    return (
      <SwitchUI checked={value} label={label} disabled={disabled} className={className} onChange={handleChange} shadow={shadow} />
    );
  }

  return (
    <FormSwitch
      name={name}
      label={label}
      disabled={disabled}
      className={className}
      onValueChange={onValueChange}
      shadow={shadow}
    />
  );
}

interface SwitchUIProps {
  checked: boolean;
  label?: string;
  disabled?: boolean;
  className?: string;
  onChange: () => void;
  error?: boolean;
  shadow?: boolean;
}

function SwitchUI({ checked, label, disabled = false, className = "", onChange, error = false, shadow = true }: SwitchUIProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        {label && <span className="select-none text-sm font-medium text-foreground">{label}</span>}
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={label}
          disabled={disabled}
          onClick={onChange}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center border-2 border-(--edge) p-0 outline-none transition-colors ${checked ? "bg-primary" : "bg-card"} disabled:cursor-not-allowed disabled:opacity-50 ${shadow ? "field-shadow" : ""} ${error ? "ring-2 ring-danger/20" : ""} focus-visible:ring-2 focus-visible:ring-ring`}
        >
          <span className={`block size-5 bg-background edge-shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`} />
        </button>
      </div>
    </div>
  );
}

interface FormSwitchProps<T extends FieldValues> {
  name: SwitchProps<T>["name"];
  label?: string;
  disabled?: boolean;
  className?: string;
  onValueChange?: (value: boolean) => void;
  shadow?: boolean;
}

function FormSwitch<T extends FieldValues>({
  name,
  label,
  disabled,
  className,
  onValueChange,
  shadow,
}: FormSwitchProps<T>) {
  const { control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  const error = name ? errors[name] : undefined;

  return (
    <Controller
      name={name!}
      control={control}
      render={({ field }) => (
        <SwitchUI
          checked={Boolean(field.value)}
          label={label}
          disabled={disabled}
          className={className}
          error={Boolean(error)}
          shadow={shadow}
          onChange={() => {
            if (disabled) return;
            const nextValue = !Boolean(field.value);
            field.onChange(nextValue);
            field.onBlur();
            onValueChange?.(nextValue);
          }}
        />
      )}
    />
  );
}

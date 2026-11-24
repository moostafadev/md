"use client";

import { useId } from "react";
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
      <SwitchUI
        checked={value}
        label={label}
        disabled={disabled}
        className={className}
        onChange={handleChange}
        shadow={shadow}
      />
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

function SwitchUI({
  checked,
  label,
  disabled = false,
  className = "",
  onChange,
  error = false,
  shadow = true,
}: SwitchUIProps) {
  const id = useId();

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        {label && (
          <label
            htmlFor={id}
            className={`select-none text-sm font-medium text-foreground ${
              disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
            }`}
          >
            {label}
          </label>
        )}

        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled}
          onClick={onChange}
          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center border-2 border-(--edge) p-0.5 transition-[background-color,border-color,transform,box-shadow] duration-150 [--edge-shadow-size:3px] disabled:cursor-not-allowed disabled:opacity-50 ${
            checked ? "bg-primary" : "bg-card"
          } ${shadow ? "field-shadow" : ""} ${error ? "border-danger!" : ""}`}
        >
          <span
            aria-hidden="true"
            className={`block size-5 shrink-0 transition-transform duration-150 ${
              checked
                ? "translate-x-5 bg-primary-foreground rtl:-translate-x-5"
                : "translate-x-0 bg-muted-foreground"
            }`}
          />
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

"use client";

import { useFormContext, useFormState } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { TextareaProps } from "./types";

export default function Textarea<T extends FieldValues>({
  name,
  label,
  placeholder,
  rows = 3,
  className,
  disabled = false,
  rules,
  shadow = true,
  dir,
}: TextareaProps<T>) {
  const { register, control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  const error = errors[name];
  const errorMessage =
    typeof error?.message === "string" && error.message
      ? error.message
      : error?.type === "required"
        ? "This field is required"
        : undefined;

  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-medium ${error ? "text-danger" : "text-foreground"}`}
        >
          {label}
        </label>
      )}
      <textarea
        id={name}
        dir={dir}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full resize-none border-2 border-(--edge) bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all disabled:cursor-not-allowed disabled:opacity-50 ${shadow ? "field-shadow" : ""} ${error ? "border-danger!" : ""}`}
        {...register(name, rules)}
      />
      {errorMessage && (
        <span className="text-xs font-medium text-danger">{errorMessage}</span>
      )}
    </div>
  );
}

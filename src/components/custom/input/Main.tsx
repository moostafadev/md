"use client";

import { Eye, EyeOff, Hash, LockKeyhole, Phone } from "lucide-react";
import { useState } from "react";
import { FieldError, get, useFormContext, useFormState } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { InputProps } from "./types";

const sanitizePhoneNumber = (value: string) => value.replace(/\D/g, "");

const sanitizeNumber = (value: string) => {
  let sanitized = value.replace(/[^\d.-]/g, "");
  sanitized =
    sanitized[0] === "-"
      ? "-" + sanitized.slice(1).replace(/-/g, "")
      : sanitized.replace(/-/g, "");
  const firstDotIndex = sanitized.indexOf(".");
  if (firstDotIndex !== -1) {
    sanitized =
      sanitized.slice(0, firstDotIndex + 1) +
      sanitized.slice(firstDotIndex + 1).replace(/\./g, "");
  }
  return sanitized;
};

export default function Input<T extends FieldValues>({
  name,
  label,
  placeholder,
  type = "text",
  className,
  showIconLabel = false,
  rules,
  onValueChange,
  shadow = true,
  dir,
}: InputProps<T>) {
  const { register, control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  const [showPassword, setShowPassword] = useState(false);
  const error = get(errors, name) as FieldError | undefined;
  const errorMessage =
    typeof error?.message === "string" && error.message
      ? error.message
      : error?.type === "required"
        ? "This field is required"
        : undefined;
  const isPassword = type === "password";
  const isPhone = type === "tel";
  const isNumber = type === "number";
  const TypeIcon = isPhone
    ? Phone
    : isPassword
      ? LockKeyhole
      : isNumber
        ? Hash
        : null;
  const inputType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : isNumber
      ? "text"
      : type;
  const { onChange, ...registerProps } = register(name, rules);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (isPhone) event.target.value = sanitizePhoneNumber(event.target.value);
    if (isNumber) event.target.value = sanitizeNumber(event.target.value);
    onChange(event);
    onValueChange?.(event.target.value);
  };

  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      {label && (
        <label
          htmlFor={name}
          className={`flex items-center gap-1.5 text-sm font-medium ${error ? "text-danger" : "text-foreground"}`}
        >
          {TypeIcon && showIconLabel && (
            <TypeIcon
              aria-hidden="true"
              className="size-3.5 text-muted-foreground"
            />
          )}
          <span>{label}</span>
        </label>
      )}
      <div
        className={`flex items-stretch border-2 border-(--edge) bg-card transition-colors focus-within:border-primary ${shadow ? "field-shadow" : ""} ${error ? "border-danger!" : ""}`}
      >
        <input
          id={name}
          type={inputType}
          dir={dir}
          placeholder={placeholder}
          inputMode={isPhone || isNumber ? "decimal" : undefined}
          autoComplete={isNumber ? "off" : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
          {...registerProps}
          onChange={handleChange}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            className="flex w-10 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        )}
      </div>
      {errorMessage && (
        <span className="mt-2 text-xs font-medium text-danger">
          {errorMessage}
        </span>
      )}
    </div>
  );
}

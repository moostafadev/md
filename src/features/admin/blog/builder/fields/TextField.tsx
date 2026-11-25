"use client";

import { useId } from "react";

type TextFieldProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dir?: "ltr" | "rtl";
  hint?: string;
  className?: string;
};

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  dir,
  hint,
  className = "",
}: TextFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
      )}
      <input
        id={id}
        type="text"
        dir={dir}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full border-2 border-edge bg-card px-3 py-2 text-sm outline-none transition-colors focus:border-primary placeholder:text-muted-foreground ${className}`}
      />
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}

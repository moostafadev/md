"use client";

import { useId } from "react";
import type { ComponentPropsWithRef } from "react";

type AreaFieldProps = Omit<
  ComponentPropsWithRef<"textarea">,
  "onChange" | "value"
> & {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
};

export function AreaField({
  label,
  value,
  onChange,
  hint,
  className = "",
  ...props
}: AreaFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
      )}
      <textarea
        {...props}
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`field-sizing-content min-h-24 w-full resize-none border-2 border-edge bg-card px-3 py-2 text-sm leading-7 outline-none transition-colors focus:border-primary placeholder:text-muted-foreground ${className}`}
      />
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}

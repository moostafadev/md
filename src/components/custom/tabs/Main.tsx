"use client";

import type { TabsProps } from "./types";

export default function Tabs<T extends string>({
  items,
  value,
  onChange,
  label,
  className = "",
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={`inline-flex w-fit max-w-full overflow-x-auto border-2 border-edge bg-card p-0.5 ${className}`}
    >
      {items.map((item) => {
        const active = item.value === value;

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={`cursor-pointer whitespace-nowrap px-4 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

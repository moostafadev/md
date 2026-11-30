"use client";

import { MD_LOGO_COLORS } from "@/components/custom/logo";

import { POSTER_THEME_COLOR_KEYS } from "./constants";

type PosterThemeColorKey = (typeof POSTER_THEME_COLOR_KEYS)[number];

type PosterThemeColorPickerProps = {
  value: string;
  primaryColor: string;
  label: string;
  names: Record<PosterThemeColorKey, string>;
  onChange: (color: string) => void;
};

export function PosterThemeColorPicker({
  value,
  primaryColor,
  label,
  names,
  onChange,
}: PosterThemeColorPickerProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">{label}</p>
      <div role="group" aria-label={label} className="flex flex-wrap gap-3">
        {POSTER_THEME_COLOR_KEYS.map((key) => {
          const color = key === "primary" ? primaryColor : MD_LOGO_COLORS[key];
          const active = value.toLowerCase() === color.toLowerCase();

          return (
            <button
              key={key}
              type="button"
              aria-label={names[key]}
              aria-pressed={active}
              title={names[key]}
              onClick={() => onChange(color)}
              className={`flex size-11 items-center justify-center rounded-full border-2 transition-shadow ${
                active
                  ? "border-foreground ring-2 ring-primary ring-offset-2"
                  : "border-border hover:ring-2 hover:ring-primary/50"
              }`}
            >
              <span
                aria-hidden="true"
                className="size-7 rounded-full border border-black/10"
                style={{ backgroundColor: color }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

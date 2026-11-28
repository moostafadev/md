"use client";

import { Button } from "@/components/custom/button";
import { Tooltip } from "@/components/custom/tooltip";

import { useTheme } from "../context";

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Tooltip content={isDark ? "Light theme" : "Dark theme"} focusable={false}>
      <Button
        variant="solid"
        size="icon"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();

          toggleTheme({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
        }}
        aria-label="Toggle theme"
        aria-pressed={isDark}
        suppressHydrationWarning
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <g className="hidden dark:block">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
            <path d="m4.93 4.93 1.42 1.42m11.3 11.3 1.42 1.42m-1.42-12.72-1.42 1.42M6.35 17.65l-1.42 1.42" />
          </g>
          <path
            className="dark:hidden"
            d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.003.803.401"
          />
        </svg>
      </Button>
    </Tooltip>
  );
}

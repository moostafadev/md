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
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {isDark ? (
            <>
              {/* Sun Icon */}
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </>
          ) : (
            <>
              {/* Moon Icon */}
              <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.003.803.401" />
            </>
          )}
        </svg>
      </Button>
    </Tooltip>
  );
}

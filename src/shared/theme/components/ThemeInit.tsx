"use client";

export function ThemeInit() {
  if (typeof window !== "undefined") return null;

  return <script src="/theme-init.js" />;
}

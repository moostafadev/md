"use client";

import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";

import { ThemeContext } from "../context";
import { THEME_STORAGE_KEY, THEME_VALUES } from "../libs";
import type { ResolvedTheme, Theme, ThemeOrigin } from "../context";
import type { ThemeProviderProps } from "./types";

const THEME_CHANGE_EVENT = "md-theme-change";
const REVEAL_DURATION = 0.6;

function getStoredTheme(): Theme {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);

    return THEME_VALUES.find((theme) => theme === value) ?? "system";
  } catch {
    return "system";
  }
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function subscribeSystemTheme(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  mediaQuery.addEventListener("change", callback);

  return () => mediaQuery.removeEventListener("change", callback);
}

function getSystemTheme(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerSystemTheme(): boolean {
  return false;
}

function subscribeMounted() {
  return () => {};
}

function getMountedSnapshot(): boolean {
  return true;
}

function getServerMountedSnapshot(): boolean {
  return false;
}

function getServerTheme(): Theme {
  return "system";
}

function applyTheme(theme: ResolvedTheme) {
  const root = document.documentElement;
  const isDark = theme === "dark";

  if (
    root.classList.contains("dark") === isDark &&
    root.dataset.theme === theme
  ) {
    return;
  }

  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(style);

  root.classList.toggle("dark", isDark);
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  void getComputedStyle(root).opacity;
  requestAnimationFrame(() => requestAnimationFrame(() => style.remove()));
}

function writeStoredTheme(value: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, value);
  } catch {}

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    getStoredTheme,
    getServerTheme,
  );

  const systemIsDark = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemTheme,
    getServerSystemTheme,
  );

  const mounted = useSyncExternalStore(
    subscribeMounted,
    getMountedSnapshot,
    getServerMountedSnapshot,
  );

  const resolvedTheme: ResolvedTheme =
    theme === "system" ? (systemIsDark ? "dark" : "light") : theme;

  const setTheme = useCallback((value: Theme) => {
    writeStoredTheme(value);
  }, []);

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const next: ResolvedTheme = resolvedTheme === "dark" ? "light" : "dark";
      const root = document.documentElement;

      const canReveal =
        origin &&
        typeof document.startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!canReveal) {
        applyTheme(next);
        writeStoredTheme(next);
        return;
      }

      const { x, y } = origin;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const loadMotion = import("motion/react");

      root.dataset.themeReveal = "";
      root.style.setProperty("--theme-x", `${x}px`);
      root.style.setProperty("--theme-y", `${y}px`);
      root.style.setProperty("--theme-r", "0px");

      const transition = document.startViewTransition(() => {
        applyTheme(next);
        writeStoredTheme(next);
      });

      transition.ready
        .then(() => loadMotion)
        .then(({ animate }) => {
          animate(0, radius, {
            duration: REVEAL_DURATION,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (value) =>
              root.style.setProperty("--theme-r", `${value}px`),
            onComplete: () =>
              root.style.setProperty("--theme-r", `${radius}px`),
          });
        })
        .catch(() => {});

      transition.finished.finally(() => {
        delete root.dataset.themeReveal;
        root.style.removeProperty("--theme-x");
        root.style.removeProperty("--theme-y");
        root.style.removeProperty("--theme-r");
      });
    },
    [resolvedTheme],
  );

  useLayoutEffect(() => {
    if (!mounted) return;

    applyTheme(resolvedTheme);
  }, [resolvedTheme, mounted]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        mounted,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

import type { ThemePreference } from "../libs";

export type Theme = ThemePreference;
export type ResolvedTheme = "light" | "dark";

export interface ThemeOrigin {
  x: number;
  y: number;
}

export interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  mounted: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
}

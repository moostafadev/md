import type { SVGProps } from "react";

export type LogoColor =
  | "primary"
  | "blue"
  | "red"
  | "orange"
  | "green"
  | "purple"
  | "pink"
  | "teal"
  | "yellow";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "monochrome";
  accent?: LogoColor;
  color?: string;
  slashColor?: string;
}

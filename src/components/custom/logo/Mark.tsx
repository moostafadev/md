import type { SVGProps } from "react";

import {
  D_PATH,
  MD_LOGO_COLORS,
  M_PATH,
  SLASH_START_X,
  VB_H,
  VB_W,
  VB_X,
  VB_Y,
  VIEWBOX_H,
} from "./constants";
import type { LogoColor } from "./types";

export interface LogoMarkProps extends SVGProps<SVGSVGElement> {
  clipId: string;
  variant?: "default" | "monochrome";
  accent?: LogoColor;
  color?: string;
  slashColor?: string;
}

export function LogoMark({
  clipId,
  variant = "default",
  accent = "blue",
  color,
  slashColor,
  style,
  ...props
}: LogoMarkProps) {
  const baseColor = color ?? "currentColor";

  const accentColor =
    slashColor ??
    (variant === "monochrome" ? baseColor : MD_LOGO_COLORS[accent]);

  const accentStyle = accentColor.startsWith("var(")
    ? { fill: accentColor }
    : undefined;

  const flip = `translate(0,${VIEWBOX_H}) scale(0.1,-0.1)`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ aspectRatio: `${VB_W} / ${VB_H}`, ...style }}
      role="img"
      aria-label="MD Logo"
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x={SLASH_START_X}
            y={VB_Y}
            width={VB_X + VB_W - SLASH_START_X}
            height={VB_H}
          />
        </clipPath>
      </defs>

      <g transform={flip} fill={baseColor} stroke="none">
        <path d={M_PATH} />
        <path d={D_PATH} />
      </g>

      <g clipPath={`url(#${clipId})`}>
        <path
          d={M_PATH}
          transform={flip}
          stroke="none"
          fill={accentColor}
          style={accentStyle}
        />
      </g>
    </svg>
  );
}

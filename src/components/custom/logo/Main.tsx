import { useId } from "react";
import type { LogoProps, LogoColor } from "./types";

const VB_X = 100;
const VB_Y = 142;
const VB_W = 1589;
const VB_H = 637;
const VIEWBOX_H = 887;
const SLASH_START_X = 554;

export const MD_LOGO_COLORS: Record<LogoColor, string> = {
  primary: "var(--primary)",
  blue: "#2563eb",
  red: "#dc2626",
  orange: "#f97316",
  green: "#16a34a",
  purple: "#9333ea",
  pink: "#ec4899",
  teal: "#0d9488",
  yellow: "#eab308",
};

const M_PATH =
  "M8055 7388 c-25 -35 -67 -92 -95 -128 -58 -76 -201 -268 -319 -430 -47 -63 -117 -158 -155 -211 -68 -92 -282 -382 -601 -814 -82 -111 -179 -243 -214 -291 -63 -87 -173 -239 -276 -379 -28 -38 -119 -163 -201 -277 -82 -114 -178 -248 -214 -297 -36 -49 -141 -194 -234 -322 -93 -129 -173 -238 -178 -244 -11 -12 -34 12 -100 106 -29 43 -118 169 -197 280 -80 112 -173 245 -208 294 -35 50 -93 131 -128 180 -86 120 -217 303 -277 390 -27 39 -140 199 -251 357 -111 158 -251 359 -312 445 -60 87 -170 244 -245 349 -227 322 -381 541 -460 653 -41 59 -120 172 -175 249 l-99 142 -1058 0 -1058 0 0 -3130 0 -3130 855 0 855 0 2 1922 3 1923 73 -98 c71 -95 102 -138 246 -343 99 -141 242 -340 291 -404 62 -82 272 -371 351 -485 39 -55 126 -176 194 -270 68 -93 153 -213 190 -265 115 -164 471 -657 613 -850 75 -102 168 -230 206 -285 234 -334 668 -939 676 -942 6 -1 34 32 64 75 30 42 84 118 121 167 37 50 140 191 230 315 171 234 484 658 570 770 55 72 504 674 669 898 58 79 410 549 781 1044 371 495 698 931 725 969 28 38 129 173 226 301 296 393 651 866 704 938 28 38 158 213 290 389 240 320 336 451 355 484 10 16 -44 17 -1090 17 l-1100 0 -45 -62z";

const D_PATH =
  "M11048 7358 c-91 -120 -192 -254 -308 -408 -55 -74 -120 -160 -144 -190 -41 -52 -311 -409 -390 -515 -20 -27 -70 -93 -111 -145 -40 -52 -105 -138 -143 -190 l-70 -95 1961 -5 1962 -6 120 -26 c66 -15 152 -38 190 -51 423 -146 758 -441 926 -814 45 -100 96 -278 110 -379 18 -141 7 -405 -24 -534 -61 -254 -149 -433 -311 -633 -98 -122 -158 -178 -296 -281 -173 -130 -382 -229 -590 -280 -243 -59 -66 -56 -3339 -56 l-2998 0 -39 -52 c-22 -29 -96 -127 -165 -218 -68 -91 -131 -175 -139 -187 -16 -22 -192 -256 -407 -538 -279 -367 -351 -462 -392 -518 l-42 -57 3703 3 c3364 3 3713 4 3813 19 392 58 616 116 920 235 607 239 1153 669 1507 1188 192 281 323 558 413 871 198 686 154 1430 -120 2060 -71 162 -90 199 -182 352 -247 413 -606 770 -1034 1028 -404 243 -830 390 -1384 476 -138 21 -160 22 -1537 25 l-1396 4 -64 -83z";

const sizeClasses = {
  sm: "h-6",
  md: "h-8",
  lg: "h-12",
  xl: "h-16",
};

export function Logo({
  size = "md",
  variant = "default",
  accent = "blue",
  color,
  slashColor,
  className = "",
  style,
  ...props
}: LogoProps) {
  const clipId = `md-logo-slash-${useId().replace(/:/g, "")}`;

  const baseColor = color ?? "currentColor";

  const accentColor =
    slashColor ??
    (variant === "monochrome" ? baseColor : MD_LOGO_COLORS[accent]);

  const flip = `translate(0,${VIEWBOX_H}) scale(0.1,-0.1)`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
      className={`${sizeClasses[size]} w-auto ${className}`}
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
          style={{ fill: accentColor }}
        />
      </g>
    </svg>
  );
}

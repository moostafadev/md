import type {
  ButtonColor,
  ButtonColorVariant,
  ButtonSize,
  ButtonStyleOptions,
} from "./types";

const BASE_STYLES =
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium disabled:cursor-not-allowed disabled:opacity-60";

const DEFAULT_STYLES = "transition-all duration-200 hover:shadow-sm";

const SHADOW_STYLES = "btn-shadow border-2! border-(--btn-edge)!";

const NEUTRAL_SOLID_EDGE = "[--btn-edge:var(--edge-neutral)]";

const LINK_STYLES = "btn-link";

const COLOR_STYLES: Record<ButtonColor, Record<ButtonColorVariant, string>> = {
  MAIN: {
    solid: "bg-primary text-primary-foreground hover:bg-primary/90",
    soft: "bg-primary/10 text-primary hover:bg-primary/20",
    outline: "border border-primary/50 text-primary hover:bg-primary/10",
    ghost: "text-primary hover:bg-primary/10",
    link: "text-primary hover:text-primary/80",
  },
  SECONDARY: {
    solid: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
    soft: "bg-secondary/50 text-secondary-foreground hover:bg-secondary/80",
    outline: "border border-border text-foreground hover:bg-secondary",
    ghost: "text-foreground hover:bg-secondary",
    link: "text-muted-foreground hover:text-foreground",
  },
  SUCCESS: {
    solid: "bg-success text-success-foreground hover:bg-success/90",
    soft: "bg-success/10 text-success hover:bg-success/20",
    outline: "border border-success/50 text-success hover:bg-success/10",
    ghost: "text-success hover:bg-success/10",
    link: "text-success hover:text-success/80",
  },
  DANGER: {
    solid: "bg-danger text-danger-foreground hover:bg-danger/90",
    soft: "bg-danger/10 text-danger hover:bg-danger/20",
    outline: "border border-danger/50 text-danger hover:bg-danger/10",
    ghost: "text-danger hover:bg-danger/10",
    link: "text-danger hover:text-danger/80",
  },
  WARNING: {
    solid: "bg-warning text-warning-foreground hover:bg-warning/90",
    soft: "bg-warning/10 text-warning hover:bg-warning/20",
    outline: "border border-warning/50 text-warning hover:bg-warning/10",
    ghost: "text-warning hover:bg-warning/10",
    link: "text-warning hover:text-warning/80",
  },
  INFO: {
    solid: "bg-info text-info-foreground hover:bg-info/90",
    soft: "bg-info/10 text-info hover:bg-info/20",
    outline: "border border-info/50 text-info hover:bg-info/10",
    ghost: "text-info hover:bg-info/10",
    link: "text-info hover:text-info/80",
  },
  NEUTRAL: {
    solid: "bg-foreground text-background hover:bg-foreground/90",
    soft: "bg-secondary text-foreground hover:bg-secondary/70",
    outline: "border border-border text-foreground hover:bg-secondary",
    ghost: "text-foreground hover:bg-secondary",
    link: "text-foreground hover:text-foreground/70",
  },
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  xs: "px-3 py-1.5 text-xs",
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2 text-sm",
  lg: "px-8 py-2.5 text-base",
  icon: "size-10 shrink-0 text-base font-semibold [&>svg]:size-5",
};

const LINK_SIZE_STYLES: Record<ButtonSize, string> = {
  xs: "py-0.5 text-xs",
  sm: "py-1 text-sm",
  md: "py-1 text-sm",
  lg: "py-1.5 text-base",
  icon: "size-10 shrink-0 text-base font-semibold [&>svg]:size-5",
};

const SHADOW_SIZE_STYLES: Record<ButtonSize, string> = {
  xs: "[--btn-shadow:4px]",
  sm: "[--btn-shadow:4px]",
  md: "",
  lg: "",
  icon: "[--btn-shadow:4px]",
};

const getCardStyles = (selected: boolean) =>
  selected
    ? "border-primary bg-primary/10 text-primary shadow-sm"
    : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary/5";

export const getButtonClassName = ({
  color = "NEUTRAL",
  variant = "solid",
  size = "md",
  selected = false,
  shadow = false,
  className = "",
}: ButtonStyleOptions) => {
  const isCard = variant === "card";
  const isLink = variant === "link";
  const hasShadow = shadow && !isCard && !isLink;
  const isNeutralSolid = color === "NEUTRAL" && variant === "solid";

  const appearance = isCard
    ? `relative flex-col gap-1 border text-center ${getCardStyles(selected)}`
    : COLOR_STYLES[color][variant];

  const sizing = isLink ? LINK_SIZE_STYLES[size] : SIZE_STYLES[size];

  const edge = isNeutralSolid ? NEUTRAL_SOLID_EDGE : "";

  const effect = isLink
    ? LINK_STYLES
    : hasShadow
      ? `${SHADOW_STYLES} ${edge} ${SHADOW_SIZE_STYLES[size]}`
      : DEFAULT_STYLES;

  return `${appearance} ${sizing} ${BASE_STYLES} ${effect} ${className}`;
};

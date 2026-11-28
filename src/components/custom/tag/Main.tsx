import type { COLOR } from "@/constants/types";

import type { TagProps, TagSize, TagVariant } from "./types";

const colors: Record<COLOR, Record<TagVariant, string>> = {
  MAIN: {
    solid: "border border-primary bg-primary text-primary-foreground",
    soft: "border border-primary/30 bg-primary/10 text-primary-text",
    outline: "border border-primary/50 text-primary-text",
  },
  SECONDARY: {
    solid: "border border-secondary bg-secondary text-secondary-foreground",
    soft: "border border-border bg-secondary text-secondary-foreground",
    outline: "border border-border text-foreground",
  },
  SUCCESS: {
    solid: "border border-success bg-success text-success-foreground",
    soft: "border border-success/30 bg-success/10 text-success",
    outline: "border border-success/50 text-success",
  },
  DANGER: {
    solid: "border border-danger bg-danger text-danger-foreground",
    soft: "border border-danger/30 bg-danger/10 text-danger",
    outline: "border border-danger/50 text-danger",
  },
  WARNING: {
    solid: "border border-warning bg-warning text-warning-foreground",
    soft: "border border-warning/30 bg-warning/10 text-warning",
    outline: "border border-warning/50 text-warning",
  },
  INFO: {
    solid: "border border-info bg-info text-info-foreground",
    soft: "border border-info/30 bg-info/10 text-info",
    outline: "border border-info/50 text-info",
  },
  NEUTRAL: {
    solid: "border border-foreground bg-foreground text-background",
    soft: "border border-border bg-secondary text-foreground",
    outline: "border border-border text-foreground",
  },
};

const sizes: Record<TagSize, string> = {
  xs: "px-2 py-0.5 text-[10px]",
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1.5 text-sm",
};

export default function Tag({
  children,
  color = "NEUTRAL",
  variant = "soft",
  size = "sm",
  className = "",
}: TagProps) {
  return (
    <span
      className={`${colors[color][variant]} ${sizes[size]} inline-flex w-fit items-center justify-center gap-1.5 font-medium whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

import type { ReactNode } from "react";
import type { COLOR } from "@/constants/types";

export type TagSize = "xs" | "sm" | "md";
export type TagVariant = "solid" | "soft" | "outline";

export interface TagProps {
  children: ReactNode;
  color?: COLOR;
  variant?: TagVariant;
  size?: TagSize;
  className?: string;
}

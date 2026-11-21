import type { ComponentProps, ComponentPropsWithRef } from "react";

import type { LocaleLink } from "@/shared/i18n/navigation";

export type ButtonColor =
  | "MAIN"
  | "SECONDARY"
  | "SUCCESS"
  | "DANGER"
  | "WARNING"
  | "INFO"
  | "NEUTRAL";

export type ButtonVariant =
  | "solid"
  | "soft"
  | "outline"
  | "ghost"
  | "link"
  | "card";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon";

export type ButtonColorVariant = Exclude<ButtonVariant, "card">;

export type ButtonStyleOptions = {
  color?: ButtonColor;
  variant?: ButtonVariant;
  size?: ButtonSize;
  selected?: boolean;
  shadow?: boolean;
  className?: string;
};

export type ButtonProps = Omit<ComponentPropsWithRef<"button">, "color"> &
  Omit<ButtonStyleOptions, "className"> & {
    loading?: boolean;
  };

export type ButtonLinkProps = Omit<
  ComponentProps<typeof LocaleLink>,
  "color"
> & {
  color?: ButtonColor;
  variant?: ButtonColorVariant;
  size?: ButtonSize;
  shadow?: boolean;
};

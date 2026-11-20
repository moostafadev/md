import type { Locale } from "@/shared/i18n/config";

export type NavKey = "about" | "projects" | "blog" | "contact";

export type NavItem = {
  key: NavKey;
  href: string;
  label: string;
};

export type HeaderProps = {
  locale: Locale;
};

export type NavListProps = {
  items: NavItem[];
  locale: Locale;
  label: string;
};

export type LanguageSwitcherProps = {
  locale: Locale;
};

export type NavIconProps = {
  name: NavKey;
};

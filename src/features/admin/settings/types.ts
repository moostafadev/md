import type { ReactNode } from "react";

export type SettingsTab = "ideas" | "faqs";

export type SettingsTabsProps = {
  ideas: ReactNode;
  faqs: ReactNode;
};

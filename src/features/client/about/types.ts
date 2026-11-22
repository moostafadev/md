import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import type { Locale } from "@/shared/i18n/config";

export type AboutPageProps = {
  locale: Locale;
};

export type AboutSectionProps = {
  locale: Locale;
};

export type StatItem = {
  value: string;
  label: string;
};

export type PrincipleItem = {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

export type SkillGroup = {
  number: string;
  title: string;
  items: readonly string[];
};

export type ExperienceData = {
  role: string;
  type: string;
  period: string;
  frontendPeriod: string;
  fullstackPeriod: string;
  items: string[];
  frontendItems: string[];
  fullstackItems: string[];
};

export type HighlightParts = {
  before: string;
  match: string;
  after: string;
};

export type HighlightedTextProps = {
  text: string;
  highlight: string;
};

export type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
};

export type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export type FadeUpProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export type CodeLineProps = {
  children: ReactNode;
  order: number;
  indent?: boolean;
};

export type PersonJsonLdProps = {
  name: string;
  jobTitle: string;
  description: string;
  knowsAbout: readonly string[];
};

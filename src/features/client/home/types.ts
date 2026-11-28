import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import type { PublicService } from "@/server/services/types";
import type { Locale } from "@/shared/i18n/config";

export type SectionTone = "default" | "tinted";

export type WhyMeKey = "speed" | "seo" | "bilingual" | "communication";

export type HomePageProps = {
  locale: Locale;
};

export type HeroProps = {
  locale: Locale;
};

export type HeroVisualLabels = {
  fast: string;
  seo: string;
  bilingual: string;
  status: string;
};

export type HeroVisualProps = {
  labels: HeroVisualLabels;
};

export type OfferingItem = {
  number: string;
  title: string;
  description: string;
  image?: string;
  images?: string[];
  previewUrl?: string | null;
  previewLabel?: string;
  soon?: boolean;
  soonLabel?: string;
  soonNote?: string;
};

export type OfferingSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: OfferingItem[];
  gridClassName: string;
  tone?: SectionTone;
  placeholderIcon?: LucideIcon;
};

export type ServicesJsonLdProps = {
  locale: Locale;
  services: PublicService[];
};

export type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export type SoonOverlayProps = {
  label: string;
  dimmed?: boolean;
};

export type MediaPlaceholderProps = {
  Icon: LucideIcon;
  faded?: boolean;
};

export type NumberBadgeProps = {
  value: string;
  soon?: boolean;
};

export type WhyMeIcons = Record<WhyMeKey, LucideIcon>;

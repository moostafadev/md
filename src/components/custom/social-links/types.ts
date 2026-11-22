import type { SocialLink } from "@/constants/social";

export type SocialLinksSize = "sm" | "md";
export type SocialLinksVariant = "default" | "dark";

export interface SocialLinksProps {
  links: SocialLink[];
  size?: SocialLinksSize;
  variant?: SocialLinksVariant;
  className?: string;
}

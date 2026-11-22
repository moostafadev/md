import { SocialIcon } from "../social-icon";
import type { SocialPlatform } from "@/constants/social";
import type { SocialLinksProps } from "./types";

const darkPlatformStyles: Record<SocialPlatform, string> = {
  github: "hover:border-[#f0f6fc]/60 hover:bg-[#f0f6fc]/15",
  instagram: "hover:border-[#e4405f]/60 hover:bg-[#e4405f]/15",
  x: "hover:border-white/60 hover:bg-white/10",
  telegram: "hover:border-[#26a5e4]/60 hover:bg-[#26a5e4]/15",
  facebook: "hover:border-[#1877f2]/60 hover:bg-[#1877f2]/15",
  linkedin: "hover:border-[#0a66c2]/70 hover:bg-[#0a66c2]/15",
  youtube: "hover:border-[#ff0033]/60 hover:bg-[#ff0033]/15",
  tiktok: "hover:border-[#25f4ee]/60 hover:bg-[#25f4ee]/15",
  other: "hover:border-primary hover:bg-primary/15",
};

export default function SocialLinks({
  links,
  size = "sm",
  variant = "default",
  className = "",
}: SocialLinksProps) {
  if (!links.length) return null;
  const box = size === "md" ? "size-11" : "size-9";
  const icon = size === "md" ? "size-5" : "size-4";
  const defaultLinkStyles =
    variant === "dark"
      ? "border-[#303644] bg-[#1b1f26] text-[#aab0ba]"
      : "border-border bg-card text-muted-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground";
  const shadowStyles =
    "btn-shadow border-2! border-(--btn-edge)! [--btn-edge:var(--edge-neutral)] [--btn-shadow:4px]";

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => {
        const label = link.label ?? link.platform;
        const linkStyles =
          variant === "dark"
            ? darkPlatformStyles[link.platform]
            : defaultLinkStyles;

        return (
          <a
            key={`${link.platform}-${link.url}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={label}
            title={label}
            className={`group flex ${box} items-center justify-center border transition-colors duration-200 ${shadowStyles} ${linkStyles}`}
          >
            <SocialIcon platform={link.platform} className={icon} />
          </a>
        );
      })}
    </div>
  );
}

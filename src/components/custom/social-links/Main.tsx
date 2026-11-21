import { SocialIcon } from "../social-icon";
import type { SocialLinksProps } from "./types";

export default function SocialLinks({
  links,
  size = "sm",
  className = "",
}: SocialLinksProps) {
  if (!links.length) return null;
  const box = size === "md" ? "size-11" : "size-9";
  const icon = size === "md" ? "size-5" : "size-4";

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => {
        const label = link.label ?? link.platform;
        return (
          <a
            key={`${link.platform}-${link.url}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={label}
            title={label}
            className={`flex ${box} items-center justify-center border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground`}
          >
            <SocialIcon platform={link.platform} className={icon} />
          </a>
        );
      })}
    </div>
  );
}

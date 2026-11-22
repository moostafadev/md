import { Globe, Send } from "lucide-react";

import type { SocialIconProps } from "./types";

const brandHoverStyles = {
  github: "group-hover:text-[#f0f6fc]",
  instagram: "group-hover:text-[#e4405f]",
  x: "group-hover:text-white",
  telegram: "group-hover:text-[#26a5e4]",
  facebook: "group-hover:text-[#1877f2]",
  linkedin: "group-hover:text-[#0a66c2]",
  youtube: "group-hover:text-[#ff0033]",
  tiktok: "group-hover:text-[#25f4ee]",
  other: "group-hover:text-primary",
} as const;

export default function SocialIcon({ platform, className = "size-5" }: SocialIconProps) {
  const iconClassName = `${className} text-[#aab0ba] transition-colors ${brandHoverStyles[platform]}`;

  if (platform === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label={platform} className={iconClassName}>
        <path d="M12 2C6.477 2 2 6.582 2 12.229c0 4.519 2.865 8.35 6.839 9.705.5.095.682-.223.682-.494 0-.244-.009-1.056-.014-1.914-2.782.623-3.369-1.213-3.369-1.213-.455-1.185-1.11-1.501-1.11-1.501-.908-.637.069-.624.069-.624 1.004.072 1.532 1.056 1.532 1.056.892 1.572 2.341 1.118 2.91.855.091-.666.349-1.118.635-1.375-2.221-.261-4.555-1.139-4.555-5.066 0-1.119.39-2.033 1.029-2.75-.103-.261-.446-1.304.098-2.716 0 0 .84-.276 2.75 1.051A9.335 9.335 0 0 1 12 6.711c.85.004 1.705.118 2.504.344 1.909-1.327 2.747-1.051 2.747-1.051.546 1.412.203 2.455.1 2.716.64.717 1.028 1.631 1.028 2.75 0 3.937-2.338 4.802-4.566 5.057.359.317.679.945.679 1.905 0 1.375-.012 2.484-.012 2.821 0 .274.18.594.688.493C19.137 20.574 22 16.745 22 12.229 22 6.582 17.523 2 12 2Z" />
      </svg>
    );
  }

  if (platform === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label={platform} className={iconClassName}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM6.119 20.452H2.555V9h3.564v11.452Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-label={platform} className={iconClassName}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (platform === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label={platform} className={iconClassName}>
        <path d="M14 8.2V6.7c0-.7.47-1.15 1.18-1.15H17V2h-2.8C11.1 2 10 4.1 10 6.45V8.2H7v3.95h3V22h4v-9.85h3.18l.82-3.95H14Z" />
      </svg>
    );
  }

  if (platform === "youtube") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label={platform} className={iconClassName}>
        <path d="M23 12s0-3.4-.44-5.02a2.78 2.78 0 0 0-1.96-1.96C18.98 4.58 12 4.58 12 4.58s-6.98 0-8.6.44A2.78 2.78 0 0 0 1.44 6.98C1 8.6 1 12 1 12s0 3.4.44 5.02a2.78 2.78 0 0 0 1.96 1.96c1.62.44 8.6.44 8.6.44s6.98 0 8.6-.44a2.78 2.78 0 0 0 1.96-1.96C23 15.4 23 12 23 12Zm-13.5 3.5v-7l6.5 3.5-6.5 3.5Z" />
      </svg>
    );
  }

  if (platform === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label={platform} className={iconClassName}>
        <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.52 22H3.4l7.25-8.29L2.98 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.46 4.05H6.62L17.8 19.84Z" />
      </svg>
    );
  }

  if (platform === "telegram") {
    return <Send aria-label={platform} className={iconClassName} />;
  }

  if (platform === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-label={platform} className={iconClassName}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 1 1 2.9-2.9c0-.18-.02-.36-.05-.53V11.6a6.4 6.4 0 1 0 3.5 5.71V10.4a8.2 8.2 0 0 0 4.8 1.54V8.5a4.85 4.85 0 0 1-1.03-.11Z" />
      </svg>
    );
  }

  return <Globe aria-label={platform} className={iconClassName} />;
}

import { Globe } from "lucide-react";

import type { SocialIconProps } from "./types";

export default function SocialIcon({ platform, className = "size-5" }: SocialIconProps) {
  return <Globe aria-label={platform} className={className} />;
}

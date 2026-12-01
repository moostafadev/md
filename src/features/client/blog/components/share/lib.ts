import type { ShareTargetKey } from "./types";

export function getShareHref(
  target: ShareTargetKey,
  url: string,
  title: string,
): string {
  const link = encodeURIComponent(url);
  const text = encodeURIComponent(title);

  switch (target) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
    case "x":
      return `https://twitter.com/intent/tweet?text=${text}&url=${link}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${link}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${link}`;
    case "telegram":
      return `https://t.me/share/url?url=${link}&text=${text}`;
  }
}

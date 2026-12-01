import type { BlogPostLabels } from "../../content";

export type ShareTargetKey =
  | "whatsapp"
  | "x"
  | "facebook"
  | "linkedin"
  | "telegram";

export type ShareTarget = {
  key: ShareTargetKey;
  name: string;
  className: string;
};

export type ShareLabels = Pick<
  BlogPostLabels,
  "shareTitle" | "shareOn" | "copyLink" | "linkCopied" | "copyFailed"
>;

export type PostShareProps = {
  url: string;
  title: string;
  labels: ShareLabels;
};

export type ShareIconProps = {
  target: ShareTargetKey;
  className?: string;
};

export type ShareLinksProps = {
  url: string;
  title: string;
  shareOn: string;
  onNavigate: () => void;
};

export type CopyLinkButtonProps = {
  url: string;
  labels: Pick<ShareLabels, "copyLink" | "linkCopied" | "copyFailed">;
};
